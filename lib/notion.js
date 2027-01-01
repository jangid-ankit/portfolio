import 'server-only'
import { Client } from '@notionhq/client'
import { unstable_cache } from 'next/cache'
import { createProjectReader } from './projects.mjs'

const token = process.env.NOTION_TOKEN
const databaseId = process.env.NOTION_PROJECTS_DB_ID

// The Data Cache holds only serializable article metadata. Keep credentials and
// expiring file URLs out of its keys and values, and the SDK out of fetch caching.
export const findProject = token && databaseId
  ? createProjectReader(new Client({
      auth: token,
      timeoutMs: 10000,
      fetch: (url, init) => fetch(url, { ...init, next: { revalidate: 0 } }),
    }), databaseId, load => unstable_cache(load, ['project-index-v1', databaseId], {
      revalidate: 300,
    }))
  : null
