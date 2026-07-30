import { footer } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-beige bg-cream py-12">
      <div className="mx-auto flex max-w-content flex-col items-center gap-2 px-6 text-center md:px-10">
        <p className="font-serif text-lg text-ink">{footer.name}</p>
        <p className="text-sm text-sage">{footer.madeWith}</p>
        <p className="mt-2 text-xs text-sage/70">{footer.copyright}</p>
      </div>
    </footer>
  )
}
