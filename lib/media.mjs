// Only Notion's own file field qualifies. Never proxy a URL from a query
// parameter, a rich-text link, or an author-supplied external embed.
export function hostedFile(block) {
  const value = block?.[block.type]
  if (value?.type !== 'file' || !value.file?.url) return null
  let url
  try {
    url = new URL(value.file.url)
  } catch {
    return null
  }
  if (url.protocol !== 'https:' || url.port || url.username || url.password) return null
  if (!['prod-files-secure.s3.us-west-2.amazonaws.com', 'file.notion.so'].includes(url.hostname)) return null
  return url
}

export function articleBlocks(slug, blocks) {
  return blocks.map(block => {
    const value = block[block.type]
    if (value?.type !== 'file' || !value.file) return block
    const source = hostedFile(block)
    if (!source) return { ...block, type: 'unavailable_media' }
    const path = `/media/${encodeURIComponent(slug)}/${encodeURIComponent(block.id)}`
    const version = block.last_edited_time ? `?v=${encodeURIComponent(block.last_edited_time)}` : ''
    return {
      ...block,
      [block.type]: {
        ...value,
        file: { url: path + version, name: source.pathname.split('/').pop() },
      },
    }
  })
}
