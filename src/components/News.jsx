import { useState } from 'react'
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'
import { news } from '../data/content'

// How many items are visible before the "Meer" button expands the rest.
const VISIBLE_COUNT = 4

function NewsCard({ item }) {
  const cardClass =
    'group flex h-full flex-col rounded-2xl border border-beige bg-white/60 p-7 transition hover:border-forest/40 hover:shadow-md'

  const inner = (
    <>
      <div className="flex items-center gap-3 text-xs">
        <span className="text-sage">{item.date}</span>
        <span className="rounded-full bg-forest/10 px-3 py-1 font-medium uppercase tracking-wide text-forest">
          {item.tag}
        </span>
      </div>
      <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
      <p className="mt-3 flex-1 text-sage">{item.excerpt}</p>
      {item.url && (
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest">
          Lees verder op {new URL(item.url).hostname.replace(/^www\./, '')}
          <ExternalLink
            size={15}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </span>
      )}
    </>
  )

  return item.url ? (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className={cardClass}>
      {inner}
    </a>
  ) : (
    <article className={cardClass}>{inner}</article>
  )
}

export default function News() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? news.items : news.items.slice(0, VISIBLE_COUNT)
  const hasMore = news.items.length > VISIBLE_COUNT

  return (
    <section id="actueel" className="section">
      <p className="eyebrow">{news.eyebrow}</p>
      <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">
        {news.heading}
      </h2>
      <p className="mt-4 max-w-2xl text-sage">{news.intro}</p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {visible.map((item) => (
          <NewsCard key={item.title} item={item} />
        ))}
      </div>

      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-beige px-6 py-2 text-sm font-medium text-sage transition hover:border-forest/40 hover:text-forest"
          >
            {showAll ? 'Minder' : 'Meer'}
            {showAll ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      )}
    </section>
  )
}
