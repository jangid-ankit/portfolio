import assert from 'node:assert/strict'
import test from 'node:test'
import { createProjectReader } from '../lib/projects.mjs'

const project = (id, title) => ({
  id,
  properties: { Name: { title: [{ plain_text: title }] } },
})
const page = (results, next_cursor = null) => ({ results, next_cursor })
const listProjects = async () => page([project('a', 'First'), project('b', 'Second')])

function reader(query, list) {
  const find = createProjectReader({ databases: { query }, blocks: { children: { list } } }, 'db')
  return async slug => {
    const project = await find(slug)
    return project && { ...project, blocks: await project.readBlocks() }
  }
}

test('reads all pages in order, skips unnamed rows and preserves the first matching slug', async () => {
  const query = async ({ database_id, sorts, start_cursor }) => {
    assert.equal(database_id, 'db')
    assert.deepEqual(sorts, [{ property: 'Order', direction: 'ascending' }])
    return start_cursor === 'more'
      ? page([project('a', 'Smart Planter!'), project('b', 'Smart Planter')])
      : page([{ properties: { Name: { title: [] } } }], 'more')
  }
  const get = reader(query, async ({ block_id, start_cursor }) => {
    assert.equal(block_id, 'a')
    return start_cursor === 'end' ? page([{ id: 2 }]) : page([{ id: 1 }], 'end')
  })

  assert.equal(await get('unknown'), null)
  const result = await get('smart-planter')
  assert.deepEqual(result.blocks, [{ id: 1 }, { id: 2 }])
  assert.equal(result.executed, undefined)
})

test('concurrent and repeated visits share the index and only load requested articles', async (t) => {
  const query = t.mock.fn(listProjects)
  const list = t.mock.fn(async ({ block_id }) => page([{ id: block_id }]))
  const get = reader(query, list)
  await Promise.all([get('first'), get('first'), get('missing')])
  assert.equal(list.mock.callCount(), 1)
  assert.equal((await get('second')).blocks[0].id, 'b')
  assert.equal((await get('first')).blocks[0].id, 'a')
  assert.equal(query.mock.callCount(), 1)
  assert.equal(list.mock.callCount(), 2)
})

test('refreshes the index and article bodies after five minutes', async (t) => {
  let now = Date.now()
  t.mock.method(Date, 'now', () => now)
  let revision = 1
  const get = reader(
    async () => revision === 1 ? listProjects() : page([project('a', 'First')]),
    async () => page([{ revision }])
  )
  await get('first')
  revision++
  now += 299_999
  assert.equal((await get('first')).blocks[0].revision, 1)
  now++
  assert.equal((await get('first')).blocks[0].revision, 2)
  assert.equal(await get('second'), null)
})

test('refreshes blocks early when a signed file is within a minute of expiry', async (t) => {
  let now = Date.now()
  t.mock.method(Date, 'now', () => now)
  const query = t.mock.fn(listProjects)
  const list = t.mock.fn(async () => page([{
    type: 'image',
    image: { file: { expiry_time: new Date(now + 90_000).toISOString() } },
  }]))
  const get = reader(query, list)
  await get('first')
  now += 29_999
  await get('first')
  assert.equal(list.mock.callCount(), 1)
  now++
  await get('first')
  assert.equal(list.mock.callCount(), 2)
  assert.equal(query.mock.callCount(), 1)
})

test('failed requests are retried without caching partial results', async () => {
  let databaseAttempts = 0
  let blockAttempts = 0
  const get = reader(async () => {
    if (++databaseAttempts === 1) throw new Error('database unavailable')
    return listProjects()
  }, async ({ start_cursor }) => {
    if (!start_cursor) return page([{ id: 1 }], 'more')
    if (++blockAttempts === 1) throw new Error('block unavailable')
    return page([{ id: 2 }])
  })
  await assert.rejects(get('first'), /database unavailable/)
  await assert.rejects(get('first'), /block unavailable/)
  assert.deepEqual((await get('first')).blocks, [{ id: 1 }, { id: 2 }])
})

test('a second instance can reuse serialized metadata without fetching blocks or extending freshness', async t => {
  let now = Date.now()
  t.mock.method(Date, 'now', () => now)
  const query = t.mock.fn(listProjects)
  const list = t.mock.fn(async () => page([]))
  let snapshot
  const persist = load => async () => {
    if (!snapshot || now >= snapshot.fetchedAt + 300_000) snapshot = JSON.parse(JSON.stringify(await load()))
    return snapshot
  }
  const instance = () => createProjectReader({ databases: { query }, blocks: { children: { list } } }, 'db', persist)
  await instance()('first')
  now += 299_999
  const find = instance()
  const first = await find('first')
  assert.equal(first.title[0].plain_text, 'First')
  assert.equal(query.mock.callCount(), 1)
  assert.equal(list.mock.callCount(), 0)
  await first.readBlocks()
  assert.equal(list.mock.callCount(), 1)
  now++
  await find('first')
  assert.equal(query.mock.callCount(), 2)
})
