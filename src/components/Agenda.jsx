import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Globe,
  List,
  Loader2,
  MapPin,
  Users,
} from 'lucide-react'
import { agenda } from '../data/content'
import { organisations, buurtEvents } from '../data/events'

const MONTHS_NL = [
  'januari', 'februari', 'maart', 'april', 'mei', 'juni',
  'juli', 'augustus', 'september', 'oktober', 'november', 'december',
]
const MONTHS_NL_SHORT = [
  'jan', 'feb', 'mrt', 'apr', 'mei', 'jun',
  'jul', 'aug', 'sep', 'okt', 'nov', 'dec',
]
const WEEKDAYS_NL = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo']

// 'yyyy-mm-dd' → local Date (avoids UTC shift of new Date('yyyy-mm-dd')).
function parseISO(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function toISO(date) {
  const p = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`
}

function todayISO() {
  return toISO(new Date())
}

function formatTime(e) {
  if (e.startTime && e.endTime) return `${e.startTime} tot ${e.endTime}`
  if (e.startTime) return `vanaf ${e.startTime}`
  return null
}

// Events sorted chronologically; multi-day events sort on their start date.
function sortEvents(list) {
  return [...list].sort((a, b) =>
    (a.date + (a.startTime || '')).localeCompare(b.date + (b.startTime || '')),
  )
}

/* ------------------------------- Row view -------------------------------- */

function EventRow({ event }) {
  const org = organisations[event.org]
  const d = parseISO(event.date)
  const time = formatTime(event)
  const href = event.url || org.url

  const inner = (
    <>
      {/* Date badge */}
      <div className="flex w-20 flex-shrink-0 flex-col items-center justify-center rounded-xl bg-forest/10 py-3 text-forest">
        <span className="font-serif text-2xl font-semibold leading-none">{d.getDate()}</span>
        <span className="text-xs uppercase tracking-wide">{MONTHS_NL_SHORT[d.getMonth()]}</span>
        <span className="text-[11px] text-forest/70">{d.getFullYear()}</span>
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium text-white"
            style={{ backgroundColor: org.color }}
          >
            {org.short}
          </span>
          {event.endDate && (
            <span className="text-xs text-sage">
              t/m {parseISO(event.endDate).getDate()}{' '}
              {MONTHS_NL_SHORT[parseISO(event.endDate).getMonth()]}
            </span>
          )}
        </div>
        <h3 className="mt-1.5 text-lg font-semibold">{event.title}</h3>
        {event.description && <p className="mt-1 text-sage">{event.description}</p>}
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-sage">
          {time && (
            <span className="inline-flex items-center gap-1.5">
              <Clock size={15} className="text-forest" />
              {time}
            </span>
          )}
          {event.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-forest" />
              {event.location}
            </span>
          )}
        </div>
      </div>

      {href && (
        <ExternalLink
          size={18}
          className="mt-1 flex-shrink-0 self-start text-sage transition group-hover:text-forest"
        />
      )}
    </>
  )

  const rowClass =
    'group flex flex-col gap-4 rounded-2xl border border-beige bg-white/60 p-6 transition sm:flex-row sm:items-center'

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${rowClass} hover:border-forest/40 hover:shadow-md`}
    >
      {inner}
    </a>
  ) : (
    <div className={rowClass}>{inner}</div>
  )
}

/* ----------------------------- Calendar view ----------------------------- */

// Map 'yyyy-mm-dd' → events on that day (multi-day events appear on each day).
function buildDayMap(list) {
  const map = new Map()
  for (const e of list) {
    const start = parseISO(e.date)
    const end = e.endDate ? parseISO(e.endDate) : start
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const key = toISO(d)
      if (!map.has(key)) map.set(key, [])
      map.get(key).push(e)
    }
  }
  return map
}

function CalendarView({ list }) {
  const [month, setMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })

  const dayMap = useMemo(() => buildDayMap(list), [list])
  const today = todayISO()

  // Monday-start grid covering the whole month.
  const cells = useMemo(() => {
    const first = new Date(month)
    const startOffset = (first.getDay() + 6) % 7 // days since Monday
    const start = new Date(first)
    start.setDate(first.getDate() - startOffset)
    const out = []
    for (let i = 0; i < 42; i++) {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      out.push(d)
    }
    // Drop a trailing all-outside-month week if present.
    return out[35].getMonth() === month.getMonth() ? out : out.slice(0, 35)
  }, [month])

  const shift = (delta) =>
    setMonth((m) => new Date(m.getFullYear(), m.getMonth() + delta, 1))

  return (
    <div className="mt-8">
      {/* Month navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => shift(-1)}
          aria-label="Vorige maand"
          className="rounded-full border border-beige p-2 text-sage transition hover:border-forest/40 hover:text-forest"
        >
          <ChevronLeft size={18} />
        </button>
        <h3 className="font-serif text-xl font-semibold capitalize">
          {MONTHS_NL[month.getMonth()]} {month.getFullYear()}
        </h3>
        <button
          onClick={() => shift(1)}
          aria-label="Volgende maand"
          className="rounded-full border border-beige p-2 text-sage transition hover:border-forest/40 hover:text-forest"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Grid */}
      <div className="mt-4 overflow-x-auto">
        <div className="min-w-[640px] overflow-hidden rounded-2xl border border-beige bg-white/60">
          <div className="grid grid-cols-7 border-b border-beige bg-beige/30">
            {WEEKDAYS_NL.map((wd) => (
              <div
                key={wd}
                className="px-2 py-2 text-center text-xs font-medium uppercase tracking-wide text-sage"
              >
                {wd}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((d, i) => {
              const iso = toISO(d)
              const inMonth = d.getMonth() === month.getMonth()
              const dayEvents = dayMap.get(iso) || []
              const shown = dayEvents.slice(0, 3)
              return (
                <div
                  key={iso}
                  className={`min-h-[92px] border-beige p-1.5 ${i % 7 !== 0 ? 'border-l' : ''} ${
                    i >= 7 ? 'border-t' : ''
                  } ${inMonth ? '' : 'bg-beige/20'}`}
                >
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                      iso === today
                        ? 'bg-forest font-semibold text-white'
                        : inMonth
                          ? 'text-ink'
                          : 'text-sage/50'
                    }`}
                  >
                    {d.getDate()}
                  </span>
                  <div className="mt-1 space-y-1">
                    {shown.map((e, j) => {
                      const org = organisations[e.org]
                      const href = e.url || org.url
                      const label = `${org.short}: ${e.title}${formatTime(e) ? ` (${formatTime(e)})` : ''}`
                      const chipClass =
                        'block w-full truncate rounded px-1.5 py-0.5 text-left text-[11px] leading-4 text-white transition hover:opacity-80'
                      return href ? (
                        <a
                          key={j}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={label}
                          className={chipClass}
                          style={{ backgroundColor: org.color }}
                        >
                          {e.title}
                        </a>
                      ) : (
                        <span
                          key={j}
                          title={label}
                          className={chipClass}
                          style={{ backgroundColor: org.color }}
                        >
                          {e.title}
                        </span>
                      )
                    })}
                    {dayEvents.length > shown.length && (
                      <span className="block px-1.5 text-[11px] text-sage">
                        +{dayEvents.length - shown.length} meer
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Legend: only organisations that occur in the shown events */}
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-sage">
        {Object.entries(organisations)
          .filter(([key]) => list.some((e) => e.org === key))
          .map(([key, org]) => (
          <span key={key} className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
              style={{ backgroundColor: org.color }}
            />
            {org.short}
          </span>
        ))}
      </div>
    </div>
  )
}

/* --------------------------------- Tab ----------------------------------- */

export default function Agenda() {
  const [view, setView] = useState('list') // 'list' | 'calendar'
  const [filter, setFilter] = useState('alle')
  const [audience, setAudience] = useState('alle') // 'alle' | 'publiek' | 'intern'
  // /events.json wordt dagelijks ververst door de geplande update-taak; hier
  // halen we het één keer bij het openen op.
  const [external, setExternal] = useState([])
  const [updatedAt, setUpdatedAt] = useState(null)
  const [status, setStatus] = useState('loading') // loading | live | error

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/events.json', { cache: 'no-store' })
        if (!res.ok) throw new Error(`events.json gaf status ${res.status}`)
        const data = await res.json()
        setExternal(Array.isArray(data.events) ? data.events : [])
        setUpdatedAt(data.updatedAt || null)
        setStatus('live')
      } catch (err) {
        console.error('events.json laden mislukt:', err)
        setStatus('error')
      }
    }
    load()
  }, [])

  const allEvents = useMemo(() => [...buurtEvents, ...external], [external])

  const filtered = useMemo(() => {
    let list = filter === 'alle' ? allEvents : allEvents.filter((e) => e.org === filter)
    // Events zonder audience-veld (oudere feed) tellen als publiek.
    if (audience !== 'alle') list = list.filter((e) => (e.audience || 'publiek') === audience)
    return sortEvents(list)
  }, [allEvents, filter, audience])

  // Row view only shows what's still to come; the calendar can browse history.
  const upcoming = useMemo(() => {
    const today = todayISO()
    return filtered.filter((e) => (e.endDate || e.date) >= today)
  }, [filtered])

  // Only offer filter chips for organisations that actually have events.
  const orgsWithEvents = useMemo(() => {
    const keys = new Set(allEvents.map((e) => e.org))
    return Object.entries(organisations).filter(([key]) => keys.has(key))
  }, [allEvents])

  return (
    <section id="agenda" className="section">
      <p className="eyebrow">{agenda.eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{agenda.heading}</h2>
      <p className="mt-4 max-w-2xl text-sage">{agenda.intro}</p>

      {/* Feed status + refresh */}
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
        {status === 'loading' && (
          <span className="inline-flex items-center gap-2 text-sage">
            <Loader2 className="animate-spin" size={16} />
            Agenda’s laden…
          </span>
        )}
        {status === 'live' && updatedAt && (
          <span className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3 py-1 font-medium text-forest">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex h-2 w-2 rounded-full bg-forest" />
            </span>
            Laatst bijgewerkt:{' '}
            {new Date(updatedAt).toLocaleString('nl-NL', {
              day: 'numeric',
              month: 'long',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        )}
        {status === 'error' && (
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1 font-medium text-amber-700">
            <AlertTriangle size={14} />
            Agenda-overzicht kon niet geladen worden
          </span>
        )}
      </div>

      {/* View toggle + publiek/intern filter */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-full border border-beige p-1">
          {[
            { id: 'list', label: 'Lijst', icon: List },
            { id: 'calendar', label: 'Kalender', icon: CalendarDays },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm transition ${
                view === id ? 'bg-forest text-white' : 'text-sage hover:text-forest'
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
        <div className="inline-flex rounded-full border border-beige p-1">
          {[
            { id: 'alle', label: 'Alles', icon: null },
            { id: 'publiek', label: 'Publiek', icon: Globe },
            { id: 'intern', label: 'Intern', icon: Users },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setAudience(id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm transition ${
                audience === id ? 'bg-forest text-white' : 'text-sage hover:text-forest'
              }`}
            >
              {Icon && <Icon size={15} />}
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Organisation filter */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('alle')}
          className={`rounded-full border px-4 py-1.5 text-sm transition ${
            filter === 'alle'
              ? 'border-forest bg-forest text-white'
              : 'border-beige text-sage hover:border-forest/40 hover:text-forest'
          }`}
        >
          Alle
        </button>
        {orgsWithEvents.map(([key, org]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition ${
              filter === key
                ? 'border-forest bg-forest text-white'
                : 'border-beige text-sage hover:border-forest/40 hover:text-forest'
            }`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: org.color }}
            />
            {org.short}
          </button>
        ))}
      </div>

      {view === 'list' ? (
        upcoming.length === 0 ? (
          <p className="mt-10 text-sage">Geen komende evenementen gevonden.</p>
        ) : (
          <ul className="mt-8 space-y-4">
            {upcoming.map((e, i) => (
              <li key={`${e.org}-${e.date}-${i}`}>
                <EventRow event={e} />
              </li>
            ))}
          </ul>
        )
      ) : (
        <CalendarView list={filtered} />
      )}

      <p className="mt-6 text-sm text-sage">
        Het overzicht combineert de agenda’s van de verenigingen in en om de buurt en wordt
        dagelijks automatisch bijgewerkt. Klopt er iets niet? Kijk dan op de site van de
        organisatie zelf.
      </p>
    </section>
  )
}
