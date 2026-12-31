import 'server-only'
import { Client } from '@notionhq/client'
import { createProjectReader } from './projects.mjs'

const token = process.env.NOTION_TOKEN
const databaseId = process.env.NOTION_PROJECTS_DB_ID

export const getProject = token && databaseId
  ? createProjectReader(new Client({ auth: token, timeoutMs: 10000 }), databaseId)
  : null
