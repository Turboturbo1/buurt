import {
  Flag,
  HeartHandshake,
  Leaf,
  Package,
  ShieldCheck,
  TrafficCone,
} from 'lucide-react'
import { principles } from '../data/content'

// Icoon per onderwerp — de key komt uit `icon` in content.js.
const icons = {
  renbaan: Flag,
  verkeer: TrafficCone,
  pakket: Package,
  preventie: ShieldCheck,
  schoon: Leaf,
  cohesie: HeartHandshake,
}

export default function Principles() {
  return (
    <section id="uitgangspunten" className="bg-white/50 py-24">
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
              <div
                key={p.title}
                className="rounded-2xl border border-beige bg-cream p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest/10 text-forest">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-3 text-sage">{p.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
