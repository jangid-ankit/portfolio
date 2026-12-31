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

export function createProjectReader(notion, databaseId) {
  const readIndex = cachedRead(async () => {
    const pages = await collectPaginatedAPI(notion.databases.query, {
      database_id: databaseId,
      sorts: [{ property: 'Order', direction: 'ascending' }],
    })

    // Block caches belong to this index. Refreshing it drops old and removed projects.
    const projects = new Map()
    for (const page of pages) {
      const title = page.properties?.Name?.title
      const name = title?.[0]?.plain_text
      if (!name) continue
      const slug = slugify(name, { lower: true, strict: true })
      if (!slug || projects.has(slug)) continue

      projects.set(slug, {
        title,
        executed: page.properties.Executed?.date?.start,
        updated: page.last_edited_time,
        hasCover: Boolean(page.cover),
        readBlocks: cachedRead(
          () => collectPaginatedAPI(notion.blocks.children.list, { block_id: page.id }),
          mediaDeadline
        ),
      })
    }
    return projects
  })

  return async function getProject(slug) {
    const index = await readIndex()
    const project = index.get(slug)
    if (!project) return null
    const { readBlocks, ...metadata } = project
    return { ...metadata, blocks: await readBlocks() }
  }
}
