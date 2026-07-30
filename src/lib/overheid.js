// -----------------------------------------------------------------------------
// Live feed of official announcements (officiële bekendmakingen) from
// overheid.nl's public SRU 2.0 open-data API.
//
//   Endpoint : https://repository.overheid.nl/sru
//   Docs     : https://www.overheid.nl/help/officiele-bekendmakingen
//   CORS     : Access-Control-Allow-Origin: *, safe to call from the browser,
//              no backend proxy required (works in dev and production).
//
// The API returns SRU XML; we parse it in the browser with DOMParser and map it
// to the shape the Announcements component renders.
// -----------------------------------------------------------------------------

// Streets that define "our" neighbourhood. Used both to build the query and to
// tag each result so the filter chips work.
export const STREETS = ['Waalsdorperlaan', 'Van Brienenlaan', 'Groenendaal', 'Buurtweg']

const CREATOR = 'Wassenaar' // dt.creator: the municipality
const SRU_ENDPOINT = 'https://repository.overheid.nl/sru'

const NS = {
  sru: 'http://standaarden.overheid.nl/sru',
  dc: 'http://purl.org/dc/terms/',
  ow: 'http://standaarden.overheid.nl/wetgeving/',
}

// Build the CQL query: all publications from the municipality mentioning any of
// our streets. Multi-word streets are quoted so CQL treats them as a phrase.
// NOTE: sorting must be done via the CQL `sortby` clause; the endpoint ignores
// the separate SRU `sortKeys` parameter, which silently yields an arbitrary
// subset of records instead of the most recent ones.
function buildQuery() {
  const streetClause = STREETS.map((s) => (s.includes(' ') ? `"${s}"` : s)).join(' or ')
  return `(dt.creator==${CREATOR}) and (${streetClause}) sortby dt.modified/sort.descending`
}

function textNS(el, ns, name) {
  const node = el.getElementsByTagNameNS(ns, name)[0]
  return node ? node.textContent.trim() : ''
}

// De site gebruikt bewust geen em- of en-dashes; teksten van overheid.nl
// bevatten ze wel eens. Tussen cijfers (reeksen) wordt het "tot", elders
// een komma.
function stripDashes(text) {
  return text
    .replace(/(\d)\s*[—–]\s*(\d)/g, '$1 tot $2')
    .replace(/\s*[—–]\s*/g, ', ')
}

function parseRecords(xml) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml')
  if (doc.getElementsByTagName('parsererror').length) {
    throw new Error('Kon het antwoord van overheid.nl niet verwerken.')
  }

  const records = Array.from(doc.getElementsByTagNameNS(NS.sru, 'gzd'))

  return records
    .map((rec) => {
      const id = textNS(rec, NS.dc, 'identifier')
      const title = stripDashes(textNS(rec, NS.dc, 'title'))
      const date = textNS(rec, NS.dc, 'modified') || textNS(rec, NS.dc, 'date')
      const publication = stripDashes(textNS(rec, NS.ow, 'publicatienaam')) // Gemeenteblad / Staatscourant

      // Prefer the human-readable "Rubriek" type, else the first type, else the
      // publication name.
      const types = Array.from(rec.getElementsByTagNameNS(NS.dc, 'type'))
      const rubriek = types.find((t) => (t.getAttribute('scheme') || '').includes('Rubriek'))
      const type = stripDashes((rubriek || types[0])?.textContent.trim() || publication)

      // Canonical public page for this announcement.
      const hasVersion = rec.getElementsByTagNameNS(NS.dc, 'hasVersion')[0]
      const url =
        hasVersion?.getAttribute('resourceIdentifier') ||
        (id ? `https://zoek.officielebekendmakingen.nl/${id}.html` : '#')

      // Which of our streets are named in the title (drives the filter chips).
      const streets = STREETS.filter((s) => title.toLowerCase().includes(s.toLowerCase()))

      return { id, title, date, publication, type, url, streets }
    })
    .filter((r) => r.title)
    .sort((a, b) => (b.date || '').localeCompare(a.date || '')) // newest first
}

/**
 * Fetch the latest announcements for the neighbourhood.
 * @param {{ max?: number, signal?: AbortSignal }} [opts]
 * @returns {Promise<Array>} parsed announcement records
 */
export async function fetchAnnouncements({ max = 25, signal } = {}) {
  const params = new URLSearchParams({
    version: '2.0',
    operation: 'searchRetrieve',
    'x-connection': 'officielepublicaties',
    query: buildQuery(),
    maximumRecords: String(max),
  })

  const res = await fetch(`${SRU_ENDPOINT}?${params.toString()}`, { signal })
  if (!res.ok) throw new Error(`overheid.nl gaf status ${res.status}`)
  return parseRecords(await res.text())
}

const MONTHS_NL = [
  'jan.', 'feb.', 'mrt.', 'apr.', 'mei', 'jun.',
  'jul.', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.',
]

/** Format an ISO date (2026-07-27) the Dutch way: "27 jul. 2026". */
export function formatDateNL(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return `${d} ${MONTHS_NL[m - 1]} ${y}`
}
