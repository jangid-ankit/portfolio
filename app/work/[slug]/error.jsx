'use client'

import Link from 'next/link'

export default function ProjectError() {
  return (
    <main className="px-6 py-16 text-center">
      <meta name="robots" content="noindex" />
      <h1 className="text-xl font-semibold">Project temporarily unavailable</h1>
      <p className="my-4">Please try again later.</p>
      <Link href="/" className="text-blue-700 underline">Back to work</Link>
    </main>
  )
}
