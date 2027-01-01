import { findProject } from '../../../../lib/notion'
import { hostedFile } from '../../../../lib/media.mjs'

export const dynamic = 'force-dynamic'

const failure = status => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } })

export async function GET(_request, { params }) {
  const { slug, id } = await params
  if (!findProject) return failure(503)
  try {
    const project = await findProject(slug)
    const blocks = await project?.readBlocks()
    const block = blocks?.find(item => item.id === id)
    const source = hostedFile(block)
    if (!source) return failure(404)

    // Large animations and downloads go directly to storage. Never cache
    // the redirect itself, which carries an expiring signature.
    if (block.type !== 'image' || !/\.(png|jpe?g|webp|avif)$/i.test(source.pathname)) {
      return new Response(null, {
        status: 307,
        headers: { Location: source.href, 'Cache-Control': 'private, no-store' },
      })
    }

    // Serve only raster content to next/image. No cookies, redirects or
    // upstream response headers are passed through.
    const response = await fetch(source, {
      cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000),
    })
    const type = response.headers.get('content-type')?.split(';')[0]
    if (!response.ok || !['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(type)) {
      await response.body?.cancel()
      return failure(502)
    }
    return new Response(response.body, { headers: {
      'Content-Type': type,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=300, s-maxage=300',
    } })
  } catch {
    return failure(503)
  }
}
