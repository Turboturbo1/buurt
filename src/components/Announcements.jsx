import { useEffect, useState } from 'react'
import { ExternalLink, Loader2, RefreshCw, AlertTriangle } from 'lucide-react'
import { announcements as a } from '../data/content'
import { fetchAnnouncements, formatDateNL } from '../lib/overheid'

// Normalise the static fallback items (from content.js) to the same shape the
// live feed produces, so the render path is identical either way.
const fallbackItems = a.items.map((i) => ({
  id: i.title,
  title: i.title,
  date: null,
  displayDate: i.date,
  publication: i.type,
  type: i.type,
  detail: i.detail,
  source: i.source,
  url: a.overheidUrl,
  streets: i.street ? [i.street] : [],
}))

export default function Announcements() {
  const [filter, setFilter] = useState('Alle')
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading') // loading | live | error
  const [fetchedAt, setFetchedAt] = useState(null)

  async function load(signal) {
    setStatus('loading')
    try {
      const data = await fetchAnnouncements({ max: 25, signal })
      setItems(data)
      setStatus('live')
      setFetchedAt(new Date())
    } catch (err) {
      if (err.name === 'AbortError') return
      console.error('overheid.nl feed failed:', err)
      setItems(fallbackItems) // graceful degradation
      setStatus('error')
    }
  }

  useEffect(() => {
    const ctrl = new AbortController()
    load(ctrl.signal)
    return () => ctrl.abort()
  }, [])

  const visible =
    filter === 'Alle' ? items : items.filter((i) => i.streets.includes(filter))

  return (
    <section id="bekendmakingen" className="section">
      <p className="eyebrow">{a.eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{a.heading}</h2>
      <p className="mt-4 max-w-3xl text-sage">{a.intro}</p>

      {/* Live status badge */}
      <div className="mt-6 flex items-center gap-3 text-sm">
        {status === 'live' && (
          <span className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3 py-1 font-medium text-forest">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-forest" />
            </span>
            Live via overheid.nl
          </span>
        )}
        {status === 'error' && (
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1 font-medium text-amber-700">
            <AlertTriangle size={14} />
            Live feed onbereikbaar — laatst bekende overzicht getoond
          </span>
        )}
        {status !== 'loading' && (
          <button
            onClick={() => load()}
            className="inline-flex items-center gap-1.5 text-sage transition hover:text-forest"
          >
            <RefreshCw size={14} />
            Vernieuwen
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap gap-2">
        {a.filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              filter === f
                ? 'border-forest bg-forest text-white'
                : 'border-beige text-sage hover:border-forest/40 hover:text-forest'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Loading skeleton */}
      {status === 'loading' && (
        <div className="mt-10 flex items-center gap-3 text-sage">
          <Loader2 className="animate-spin" size={20} />
          Bekendmakingen ophalen van overheid.nl…
        </div>
      )}

      {/* List */}
      {status !== 'loading' && (
        <>
          {visible.length === 0 ? (
            <p className="mt-10 text-sage">
              Geen bekendmakingen gevonden voor deze straat.
            </p>
          ) : (
            <ul className="mt-8 divide-y divide-beige border-y border-beige">
              {visible.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-2 py-5 transition sm:flex-row sm:gap-6"
                  >
                    <div className="flex w-40 flex-shrink-0 flex-col gap-1 text-sm">
                      <span className="font-medium text-ink">
                        {item.displayDate || formatDateNL(item.date)}
                      </span>
                      <span className="w-fit rounded bg-beige/60 px-2 py-0.5 text-xs uppercase tracking-wide text-sage">
                        {item.publication}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-ink transition group-hover:text-forest">
                        {item.title}
                      </h3>
                      {item.detail && (
                        <p className="mt-1 text-sm text-sage">{item.detail}</p>
                      )}
                      <p className="mt-1 text-xs capitalize text-sage/80">
                        {item.type}
                        {item.streets?.length ? ` · ${item.streets.join(', ')}` : ''}
                      </p>
                    </div>
                    <ExternalLink
                      size={18}
                      className="mt-1 flex-shrink-0 text-sage transition group-hover:text-forest"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <p className="mt-6 text-sm text-sage">
        {status === 'live' && fetchedAt
          ? `Live opgehaald: ${fetchedAt.toLocaleString('nl-NL')} — bron: overheid.nl`
          : a.updatedNote}
      </p>
      <a
        href="https://zoek.officielebekendmakingen.nl"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"
      >
        Alle bekendmakingen op overheid.nl
        <ExternalLink size={15} />
      </a>
    </section>
  )
}
