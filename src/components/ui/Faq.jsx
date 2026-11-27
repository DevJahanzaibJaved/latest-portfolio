import { FiPlus } from 'react-icons/fi'

// Native <details>: keyboard accessible, and every answer stays in the HTML for crawlers.
export default function Faq({ items }) {
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <details key={i} className="group rounded-2xl glass-card" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-heading font-semibold text-white [&::-webkit-details-marker]:hidden">
            {f.question}
            <FiPlus className="flex-shrink-0 text-accentAlt transition-transform duration-300 group-open:rotate-45" size={20} />
          </summary>
          <p className="px-6 pb-5 -mt-1 font-body leading-relaxed text-[#C9C9D1]">{f.answer}</p>
        </details>
      ))}
    </div>
  )
}
