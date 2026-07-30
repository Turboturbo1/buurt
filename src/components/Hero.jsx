import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { site } from '../data/content'
import { useTabs } from '../context/tabs'

export default function Hero() {
  const { goTab } = useTabs()
  const images = site.heroImages
  const [active, setActive] = useState(0)

  // Auto-advance the carousel when there is more than one image.
  useEffect(() => {
    if (images.length < 2) return
    const t = setInterval(
      () => setActive((i) => (i + 1) % images.length),
      6000,
    )
    return () => clearInterval(t)
  }, [images.length])

  return (
    <section id="top" className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
      {/* Background images */}
      {images.map((img, i) => (
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            i === active ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      {/* Light ink tint that melts into the cream page background at the bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/20 to-cream" />

      {/* Centre content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white">
        <p className="eyebrow text-white/80">{site.eyebrow}</p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">
          {site.title}
        </h1>
        <p className="mt-4 text-lg font-light tracking-wide text-white/80">
          {site.since}
        </p>

        <button
          onClick={() => goTab('actueel')}
          className="mt-10 flex w-full flex-col items-center gap-2 text-white/90 transition hover:text-white"
        >
          <span className="text-xs uppercase tracking-[0.25em]">Ontdek de buurt</span>
          <ChevronDown className="animate-bounce" size={22} />
        </button>
      </div>

      {/* Carousel dots */}
      {images.length > 1 && (
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Go to image ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === active ? 'w-6 bg-white' : 'w-2 bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  )
}
