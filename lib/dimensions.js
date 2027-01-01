import 'server-only'
import { imageSize } from 'image-size'
import { unstable_cache } from 'next/cache'
import { hostedFile } from './media.mjs'

// Notion does not include image dimensions. Probe a small header once per edit,
// without caching the signed URL or downloading entire animations during ISR.
async function dimensions(source) {
  const response = await fetch(source, {
    headers: { Range: 'bytes=0-4095' },
    redirect: 'error',
    cache: 'no-store',
    signal: AbortSignal.timeout(2500),
  })
  if (response.status !== 206) {
    await response.body?.cancel()
    return null
  }
  const { width, height, orientation } = imageSize(new Uint8Array(await response.arrayBuffer()))
  if (!width || !height) return null
  return orientation >= 5 ? { width: height, height: width } : { width, height }
}

export async function withDimensions(block) {
  const source = block.type === 'image' && hostedFile(block)
  if (!source || !block.last_edited_time) return block
  try {
    const measure = unstable_cache(() => dimensions(source),
      ['image-size-v1', block.id, block.last_edited_time], { revalidate: 86400 })
    return { ...block, dimensions: await measure() }
  } catch {
    // Some image formats need more than the header. Keep the article readable.
    return block
  }
}
