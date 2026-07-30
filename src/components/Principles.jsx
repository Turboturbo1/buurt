import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Flag,
  HeartHandshake,
  Leaf,
  Package,
  ShieldCheck,
  TrafficCone,
} from 'lucide-react'
import { principles, topicDetails } from '../data/content'

// Icoon per onderwerp; de key komt uit `icon` in content.js.
const icons = {
  renbaan: Flag,
  verkeer: TrafficCone,
  pakket: Package,
  preventie: ShieldCheck,
  schoon: Leaf,
  cohesie: HeartHandshake,
}

// Terug naar de bovenkant van de tab-inhoud, zodat de detailpagina (of het
// overzicht) niet halverwege gescrold opent.
function scrollToContent() {
  document.getElementById('tab-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Detailpagina van één onderwerp: tekstblokken en/of een chronologisch
// dossier met link-outs naar de originele stukken.
function TopicDetail({ slug, onBack }) {
  const topic = topicDetails[slug]
  const item = principles.items.find((p) => p.slug === slug)
  const Icon = icons[item?.icon] || Flag

  return (
    <div className="mx-auto max-w-content px-6 md:px-10">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-forest transition hover:underline"
      >
        <ArrowLeft size={16} />
        Terug naar “Waar we aan werken”
      </button>

      <div className="mt-8 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest/10 text-forest">
          <Icon size={24} />
        </div>
        <h2 className="text-3xl font-semibold md:text-4xl">{topic.heading}</h2>
      </div>
      <p className="mt-6 max-w-3xl text-sage">{topic.intro}</p>

      {topic.sections && (
        <div className="mt-10 space-y-8">
          {topic.sections.map((s) => (
            <div key={s.title} className="rounded-2xl border border-beige bg-cream p-7">
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-3 text-sage">{s.body}</p>
            </div>
          ))}
        </div>
      )}

      {topic.timeline && (
        <>
          <h3 className="mt-12 text-xl font-semibold md:text-2xl">{topic.timelineHeading}</h3>
          {/* De data staat chronologisch (oud → nieuw); we tonen nieuwste eerst. */}
          <ul className="mt-6 divide-y divide-beige border-y border-beige">
            {[...topic.timeline].reverse().map((t) => (
              <li key={t.url + t.title}>
                <a
                  href={t.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2 py-5 transition sm:flex-row sm:gap-6"
                >
                  <div className="flex w-44 flex-shrink-0 flex-col gap-1 text-sm">
                    <span className="font-medium text-ink">{t.date}</span>
                    <span className="w-fit rounded bg-beige/60 px-2 py-0.5 text-xs uppercase tracking-wide text-sage">
                      {t.org}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-ink transition group-hover:text-forest">
                      {t.title}
                    </h4>
                    <p className="mt-1 text-sm text-sage">{t.description}</p>
                  </div>
                  <ExternalLink
                    size={18}
                    className="mt-1 flex-shrink-0 text-sage transition group-hover:text-forest"
                  />
                </a>
              </li>
            ))}
          </ul>
          {topic.sourceUrl && (
            <a
              href={topic.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"
            >
              {topic.sourceLabel || topic.sourceUrl}
              <ExternalLink size={15} />
            </a>
          )}
        </>
      )}

      <div className="mt-12">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-forest transition hover:underline"
        >
          <ArrowLeft size={16} />
          Terug naar “Waar we aan werken”
        </button>
      </div>
    </div>
  )
}

export default function Principles() {
  // Slug van het geopende onderwerp; null toont het overzicht met kaarten.
  const [selected, setSelected] = useState(null)

  const open = (slug) => {
    setSelected(slug)
    scrollToContent()
  }
  const back = () => {
    setSelected(null)
    scrollToContent()
  }

  return (
    <section id="uitgangspunten" className="bg-white/50 py-24">
      {selected ? (
        <TopicDetail slug={selected} onBack={back} />
      ) : (
        <div className="mx-auto max-w-content px-6 md:px-10">
          <p className="eyebrow">{principles.eyebrow}</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">
            {principles.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-sage">{principles.intro}</p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {principles.items.map((p) => {
              const Icon = icons[p.icon] || Flag
              return (
                <button
                  key={p.title}
                  onClick={() => open(p.slug)}
                  className="group flex flex-col rounded-2xl border border-beige bg-cream p-7 text-left transition hover:-translate-y-0.5 hover:border-forest/40 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest/10 text-forest">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold transition group-hover:text-forest">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sage">{p.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-forest">
                    Lees meer
                    <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
