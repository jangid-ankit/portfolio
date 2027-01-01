import { test } from 'node:test'
import assert from 'node:assert/strict'
import { articleBlocks, hostedFile } from '../lib/media.mjs'

const storage = 'https://prod-files-secure.s3.us-west-2.amazonaws.com'
const image = url => ({
  id: 'abc', last_edited_time: 'revision-1', type: 'image',
  image: { type: 'file', file: { url }, caption: [] },
})

test('stable image paths survive signature changes and preserve the original block', () => {
  const first = image(`${storage}/example.gif?key=old`)
  const next = image(`${storage}/example.gif?key=new`)
  const result = articleBlocks('test', [first])
  assert.deepEqual(result, articleBlocks('test', [next]))
  assert.deepEqual(result[0].image.file, { name: 'example.gif', url: '/media/test/abc?v=revision-1' })
  assert.equal(hostedFile(first).search, '?key=old')
  next.last_edited_time = 'revision-2'
  assert.notDeepEqual(result, articleBlocks('test', [next]))
})

test('only direct HTTPS files on known Notion storage hosts are eligible', () => {
  for (const url of [`${storage}.example.org/file`, `${storage}:8443/file`, 'http://file.notion.so/a',
    'https://user@file.notion.so/a', 'invalid', 'https://example.com/']) {
    assert.equal(hostedFile(image(url)), null)
    assert.equal(articleBlocks('test', [image(url)])[0].type, 'unavailable_media')
  }
  const external = { type: 'image', image: { type: 'external', external: { url: storage } } }
  assert.equal(hostedFile(external), null)
  assert.equal(hostedFile(undefined), null)
  assert.deepEqual(articleBlocks('test', [external]), [external])
})
