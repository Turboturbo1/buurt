import { ExternalLink } from 'lucide-react'
import { neighbourhood as n } from '../data/content'
import BuurtMap from './BuurtMap'

function LinkList({ links }) {
  return (
    <span className="flex flex-col gap-0.5">
      {links.map((l) => (
        <a
          key={l.url}
          href={l.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-forest hover:underline"
        >
          {l.label}
          <ExternalLink size={13} />
        </a>
      ))}
    </span>
  )
}

function Table({ columns, children, minWidth }) {
  return (
    <div className="mt-8 overflow-x-auto rounded-2xl border border-beige bg-cream">
      <table className={`w-full ${minWidth} border-collapse text-left text-sm`}>
        <thead>
          <tr className="border-b border-beige">
            {columns.map((c) => (
              <th
                key={c}
                className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-sage"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

export default function Neighbourhood() {
  const { clubs, organisations } = n
  return (
    <section id="de-buurt" className="bg-white/50 py-24">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <p className="eyebrow">{n.eyebrow}</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">
          {n.heading}
        </h2>
        <p className="mt-4 max-w-2xl text-sage">{n.intro}</p>

        {/* Kaart van de buurt */}
        <BuurtMap />

        {/* Sportverenigingen */}
        <div className="mt-14">
          <h3 className="text-2xl font-semibold md:text-3xl">{clubs.heading}</h3>
          <Table columns={clubs.columns} minWidth="min-w-[640px]">
            {clubs.items.map((item) => (
              <tr
                key={item.name}
                className="border-b border-beige/60 last:border-b-0 hover:bg-forest/[0.03]"
              >
                <td className="px-5 py-4 text-sage">{item.sport}</td>
                <td className="px-5 py-4 font-medium text-ink">{item.name}</td>
                <td className="px-5 py-4 text-sage">{item.location}</td>
                <td className="px-5 py-4">
                  <LinkList links={item.links} />
                </td>
              </tr>
            ))}
          </Table>
        </div>

        {/* Overige organisaties */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold md:text-3xl">{organisations.heading}</h3>
          <Table columns={organisations.columns} minWidth="min-w-[560px]">
            {organisations.items.map((item) => (
              <tr
                key={item.name}
                className="border-b border-beige/60 last:border-b-0 hover:bg-forest/[0.03]"
              >
                <td className="px-5 py-4 font-medium text-ink">{item.name}</td>
                <td className="px-5 py-4 text-sage">{item.details}</td>
                <td className="px-5 py-4">
                  <LinkList links={item.links} />
                </td>
              </tr>
            ))}
          </Table>
        </div>
      </div>
    </section>
  )
}
