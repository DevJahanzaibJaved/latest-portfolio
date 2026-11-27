import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { slugify } from '../../lib/content'

const text = (children) =>
  [].concat(children)
    .map((c) => (typeof c === 'string' ? c : c?.props?.children ? text(c.props.children) : ''))
    .join('')

const heading = (Tag) =>
  function H({ children }) {
    return <Tag id={slugify(text(children))} className="scroll-mt-28">{children}</Tag>
  }

const components = {
  h2: heading('h2'),
  h3: heading('h3'),
  a: ({ href = '', children }) =>
    /^https?:\/\//.test(href) ? (
      <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    ) : (
      <a href={href}>{children}</a>
    ),
}

// Themed to the site: dark palette, Space Grotesk headings, accent links.
export const proseClass =
  'prose prose-invert max-w-none prose-headings:font-heading prose-headings:font-bold prose-headings:text-white ' +
  'prose-p:text-[#C9C9D1] prose-p:leading-relaxed prose-li:text-[#C9C9D1] prose-strong:text-white ' +
  'prose-a:text-accentAlt prose-a:no-underline hover:prose-a:underline prose-code:text-[#A89FFF] prose-code:before:content-none prose-code:after:content-none ' +
  'prose-blockquote:border-accent prose-blockquote:text-[#C9C9D1] prose-hr:border-white/10 ' +
  'prose-th:text-white prose-td:text-[#C9C9D1] prose-pre:bg-[#0d0d14] prose-pre:border prose-pre:border-white/10'

export default function Markdown({ children, className = '' }) {
  return (
    <div className={`${proseClass} ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{children}</ReactMarkdown>
    </div>
  )
}
