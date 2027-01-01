import { collectPaginatedAPI } from '@notionhq/client'
import slugify from 'slugify'

const fiveMinutes = 5 * 60 * 1000
const mediaBuffer = 60 * 1000

// Share in-flight reads on this server. After expiry, wait for fresh data
// instead of handing the first visitor an old signed image URL.
function cachedRead(load, deadline = () => Infinity) {
  let request
  let expiresAt

  return () => {
    if (!request || Date.now() >= expiresAt) {
      expiresAt = Infinity
      request = load()
        .then((value) => {
          expiresAt = Math.min(Date.now() + fiveMinutes, deadline(value))
          return value
        })
        .catch((error) => {
          request = undefined
          throw error
        })
    }
    return request
  }
}

function mediaDeadline(blocks) {
  let earliest = Infinity
  for (const block of blocks) {
    const file = block[block.type]?.file
    if (!file) continue
    const expiry = Date.parse(file.expiry_time)
    if (!Number.isFinite(expiry)) return 0
    earliest = Math.min(earliest, expiry - mediaBuffer)
  }
  return earliest
}

export function createProjectReader(notion, databaseId, persist = load => load) {
  const loadMetadata = persist(async () => {
    const pages = await collectPaginatedAPI(notion.databases.query, {
      database_id: databaseId,
      sorts: [{ property: 'Order', direction: 'ascending' }],
    })

    const projects = new Map()
    for (const page of pages) {
      const title = page.properties?.Name?.title
      const name = title?.[0]?.plain_text
      if (!name) continue
      const slug = slugify(name, { lower: true, strict: true })
      if (!slug || projects.has(slug)) continue
      projects.set(slug, {
        id: page.id,
        title,
        executed: page.properties.Executed?.date?.start,
        updated: page.last_edited_time,
      })
    }
    return { entries: [...projects], fetchedAt: Date.now() }
  })

  // A Data Cache hit may already be several minutes old. Never restart its
  // five-minute lifetime when a new server instance reads it.
  const readIndex = cachedRead(async () => {
    const { entries, fetchedAt } = await loadMetadata()
    const projects = new Map()
    for (const [slug, { id, ...metadata }] of entries) {
      projects.set(slug, {
        ...metadata,
        readBlocks: cachedRead(
          () => collectPaginatedAPI(notion.blocks.children.list, { block_id: id }),
          mediaDeadline
        ),
      })
    }
    return { projects, fetchedAt }
  }, index => index.fetchedAt + fiveMinutes)

  return async function findProject(slug) {
    const { projects } = await readIndex()
    return projects.get(slug) ?? null
  }
}
