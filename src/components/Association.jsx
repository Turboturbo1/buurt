import { Users, FileText, UserPlus } from 'lucide-react'
import { association as a } from '../data/content'
import { useTabs } from '../context/tabs'

const icons = [Users, FileText, UserPlus]

export default function Association() {
  const { goTab } = useTabs()
  return (
    <section id="vereniging" className="bg-white/50 py-24">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <p className="eyebrow">{a.eyebrow}</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">
          {a.heading}
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {a.cards.map((card, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-beige bg-cream p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest/10 text-forest">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{card.title}</h3>
                <p className="mt-3 text-sage">{card.description}</p>
                {card.members && (
                  <ul className="mt-4 space-y-2 border-t border-beige pt-4 text-sm">
                    {card.members.map((m) => (
                      <li key={m.name} className="flex flex-col">
                        <span className="font-medium text-ink">{m.name}</span>
                        <span className="text-sage">{m.role}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-start gap-6 rounded-2xl bg-forest p-10 text-cream md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h3 className="text-2xl font-semibold">{a.cta.heading}</h3>
            <p className="mt-2 text-cream/80">{a.cta.text}</p>
          </div>
          <button
            onClick={() => goTab('contact')}
            className="flex-shrink-0 rounded-full bg-cream px-7 py-3 font-medium text-forest transition hover:bg-white"
          >
            {a.cta.button}
          </button>
        </div>
      </div>
    </section>
  )
}
