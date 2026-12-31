'use client'

import { useEffect, useId, useState } from 'react'

async function renderDiagram(id, code) {
  const { default: mermaid } = await import('mermaid')
  mermaid.initialize({ startOnLoad: false, theme: 'dark', suppressErrorRendering: true })
  return mermaid.render(id, code)
}

export default function MermaidComponent({ code }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const [diagram, setDiagram] = useState(null)

  useEffect(() => {
    let active = true
    renderDiagram(`diagram-${id}`, code)
      .then(({ svg }) => {
        if (active) setDiagram({ code, svg })
      })
      .catch(() => {
        if (active) setDiagram(null)
      })
    return () => {
      active = false
    }
  }, [id, code])

  if (!diagram || diagram.code !== code) return <code>{code}</code>
  return <div className="mermaid" dangerouslySetInnerHTML={{ __html: diagram.svg }} />
}
