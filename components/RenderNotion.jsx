import { Fragment } from 'react'
import Image from 'next/image'
import MermaidComponent from './MermaidComponent'

import clsx from 'clsx'
import { Tweet } from 'react-tweet'

import hljs from 'highlight.js/lib/core'
// import individual languages
import javascript from 'highlight.js/lib/languages/javascript'
hljs.registerLanguage('javascript', javascript)
import typescript from 'highlight.js/lib/languages/typescript'
hljs.registerLanguage('typescript', typescript)
import python from 'highlight.js/lib/languages/python'
hljs.registerLanguage('python', python)
import html from 'highlight.js/lib/languages/xml'
hljs.registerLanguage('html', html)
import plaintext from 'highlight.js/lib/languages/plaintext'
hljs.registerLanguage('plaintext', plaintext)

import 'katex/dist/katex.min.css';
import katex from 'katex'

function Equation({ math, display = false }) {
  const Element = display ? 'div' : 'span'
  const html = katex.renderToString(math, { displayMode: display, throwOnError: false, trust: false })
  // biome-ignore lint/security/noDangerouslySetInnerHtml: Only KaTeX output with trusted commands disabled.
  return <Element dangerouslySetInnerHTML={{ __html: html }} />
}

export const Text = ({ text, className }) => {
  if (!text) {
    return null
  }
  return text.map((value, index) => {
    if (value.type === 'equation') {
      // biome-ignore lint/suspicious/noArrayIndexKey: Static Notion rich-text spans have no IDs.
      return <Equation key={index} math={value.equation.expression} />
    }
    if (!value.text) return value.plain_text

    const {
      annotations: { bold, code, color, italic, strikethrough, underline },
      text,
    } = value
    return (
      <span
        // biome-ignore lint/suspicious/noArrayIndexKey: Static Notion rich-text spans have no IDs.
        key={index}
        className={clsx(
          bold && 'font-bold',
          italic && 'italic',
          underline && 'underline',
          strikethrough && 'line-through',
          code && 'font-mono',
          color && `text-${color}`,
          className
        )}
      >
        {text.link ? (
          <a href={text.link.url}>{text.content}</a>
        ) : code ? (
          <code>{text.content}</code>
        ) : (
          text.content
        )}
      </span>
    )
  })
}

const components = {
  AvatarImg: (props) => <Image unoptimized {...props} />,
  MediaImg: (props) => <Image unoptimized {...props} fill />,
}

const Embed = (value, type, dimensions) => {
  let src

  try {
    src = value.type === 'external' ? value.external.url : value.file.url
  } catch {
    src = value.url
  }
  const caption = value.caption ? value.caption[0]?.plain_text : ''
  if (src.startsWith('https://x.com')) {
    const tweetId = src.match(/status\/(\d+)/)?.[1]
    if (!tweetId) return <a href={src}>View post</a>
    return (
      <div className="justify-center light md:flex">
        <Tweet id={tweetId} components={components} />
      </div>
    )
  } else if (src.startsWith('https://www.youtube.com')) {
    if (src.includes('watch?v=')) {
      src = src.replace('watch?v=', 'embed/')
    } else if (src.includes('shorts')) {
      src = src.replace('shorts', 'embed')
    }
    return (
      <iframe
        title={caption || 'YouTube video'}
        loading="lazy"
        className="w-full aspect-video rounded-3xl"
        src={src}
      />
    )
  } else if (type === 'image') {
    const optimize = src.startsWith('/media/') && /\.(png|jpe?g|webp|avif)$/i.test(value.file?.name)

    return (
      <>
        <div className="flex items-center justify-center">
          <Image
            unoptimized={!optimize}
            sizes="(min-width: 768px) 672px, (min-width: 640px) calc(100vw - 96px), calc(100vw - 48px)"
            src={src}
            alt={caption ? caption : 'Notion image'}
            className={
              'block h-auto w-full rounded-md object-contain duration-700 ease-in-out blur-0 grayscale-0'
            }
            height={dimensions?.height || 300}
            width={dimensions?.width || 500}
            loading="lazy"
          />
        </div>
        {caption && <figcaption className="text-center">{caption}</figcaption>}
      </>
    )
  } else {
    return <div>Not supported</div>
  }
}

// Notion returns each list item as a sibling block. Keep consecutive items together.
export function renderBlocks(blocks) {
  const elements = []
  for (let i = 0; i < blocks.length;) {
    const block = blocks[i]
    const { type, id } = block
    if (type !== 'numbered_list_item' && type !== 'bulleted_list_item') {
      elements.push(<Fragment key={id}>{renderBlock(block)}</Fragment>)
      i++
      continue
    }

    const List = type === 'numbered_list_item' ? 'ol' : 'ul'
    const items = []
    while (blocks[i]?.type === type) {
      const item = blocks[i++]
      const { rich_text, children } = item[type]
      items.push(
        <li key={item.id}>
          <Text text={rich_text} />
          {children && renderBlocks(children)}
        </li>
      )
    }
    elements.push(<List key={id}>{items}</List>)
  }
  return elements
}

function renderBlock(block) {
  const { type, id } = block
  const value = block[type]

  switch (type) {
    case 'paragraph':
      return <p><Text text={value.rich_text} /></p>
    case 'heading_1':
      return <h2><Text text={value.rich_text} /></h2>
    case 'heading_2':
      return <h3><Text text={value.rich_text} /></h3>
    case 'heading_3':
      return <h4><Text text={value.rich_text} /></h4>
    case 'to_do':
      return (
        <div>
          <label htmlFor={id}>
            <input type="checkbox" id={id} defaultChecked={value.checked} />{' '}
            <Text text={value.rich_text} />
          </label>
        </div>
      )
    case 'toggle':
      return (
        <details>
          <summary>
            <Text text={value.rich_text} />
          </summary>
          {value.children && renderBlocks(value.children)}
        </details>
      )
    case 'child_page':
      return <p>{value.title}</p>
    case 'unavailable_media':
      return <p>Media temporarily unavailable.</p>
    case 'image':
    case 'video':
    case 'embed':
      return <figure>{Embed(value, type, block.dimensions)}</figure>
    case 'divider':
      return <hr key={id} />
    case 'quote':
      return <blockquote key={id}><Text text={value.rich_text} /></blockquote>
    case 'code': {
      const language = value.language.replace(' ', '').toLowerCase()
      const code = value.rich_text.map((part) => part.plain_text).join('')
      if (language === 'mermaid') {
        return (
          <pre>
            <MermaidComponent code={code} key={id} />
          </pre>
        )
      }
      // Proceed with syntax highlighting for other languages
      let codeHighlight
      try {
        codeHighlight = hljs.highlight(code, {
          language,
        }).value
      } catch {
        codeHighlight = hljs.highlight(code, {
          language: 'plaintext',
        }).value
      }

      return (
        <pre>
          <code
            // biome-ignore lint/security/noDangerouslySetInnerHtml: highlight.js escapes source before adding markup.
            dangerouslySetInnerHTML={{ __html: codeHighlight }}
            key={id}
          ></code>
        </pre>
      )
    }
    case 'pdf':
    case 'file': {
      const src_file =
        value.type === 'external' ? value.external.url : value.file.url
      const splitSourceArray = src_file.split('/')
      const lastElementInArray = splitSourceArray[splitSourceArray.length - 1]
      const caption_file = value.caption ? value.caption[0]?.plain_text : ''
      return (
        <figure>
          <div>
            📎{' '}
            <a href={src_file}>
              {value.file?.name || lastElementInArray.split('?')[0]}
            </a>
          </div>
          {caption_file && <figcaption>{caption_file}</figcaption>}
        </figure>
      )
    }

    case 'equation':
      return <Equation display math={value.expression} />;

    default:
      return `❌ Unsupported block (${
        type === 'unsupported' ? 'unsupported by Notion API' : type
      })`
  }
}
