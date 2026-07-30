import { useMemo, useState } from 'react'
import { neighbourhood } from '../data/content'

// -----------------------------------------------------------------------------
// Illustrative watercolor-style map of the neighbourhood, drawn as SVG so the
// club locations can be interactive: hover shows info, click opens the website.
//
// Geography is stylised (based on the aerial layout): N440 along the top,
// Zijdeweg on the right, Benoordenhoutseweg bottom-right, the renbaan as the
// centrepiece, with Waalsdorperlaan / Buurtweg / Groenendaal / Van Brienenlaan
// connecting the sports clubs around it.
//
// Positions live in the SPOTS array below — tweak cx/cy/points to move a club.
// Club names must match `content.js` exactly; info and links are looked up
// there so everything stays defined in one place.
// -----------------------------------------------------------------------------

const SPOTS = [
  { name: 'Draf- en Renbaan Duindigt', shape: { type: 'ellipse', cx: 760, cy: 300, rx: 95, ry: 215, rot: 20 } },
  { name: 'Minidravers Duindigt (ponykoersen)', shape: { type: 'circle', cx: 698, cy: 452, r: 30 } },
  { name: 'Landgoed Duindigt', shape: { type: 'poly', points: '790,430 1010,470 1040,620 950,760 800,740 740,580' } },
  { name: 'Hockeyvereniging HGC', shape: { type: 'poly', points: '95,255 205,255 210,330 100,335' } },
  { name: 'Haagsche Country Club Groen-Geel', shape: { type: 'poly', points: '215,300 310,305 305,380 210,375' } },
  { name: 'RKSV Graaf Willem II – VAC', shape: { type: 'poly', points: '95,345 200,345 195,420 100,420' } },
  { name: 'The Hague Road Runners', shape: { type: 'circle', cx: 335, cy: 345, r: 27 } },
  { name: 'Gilde Sint Sebastiaen', shape: { type: 'circle', cx: 282, cy: 248, r: 23 } },
  { name: 'Manege Ten Hagen', shape: { type: 'circle', cx: 368, cy: 296, r: 24 } },
  { name: 'Golfpark Groendael', shape: { type: 'poly', points: '245,125 420,115 435,215 330,240 250,215' } },
  { name: 'Golf Duinzigt', shape: { type: 'poly', points: '560,150 685,160 690,255 570,262' } },
  { name: "SVC'08", shape: { type: 'poly', points: '482,615 598,618 595,695 480,690' } },
  { name: 'T.C. Park Marlot', shape: { type: 'poly', points: '522,698 645,700 640,765 520,762' } },
]

// Deterministic pseudo-random (stable between renders) for tree dabs.
function makeRng(seed) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

function treeDabs(seed, cx, cy, rx, ry, count) {
  const rng = makeRng(seed)
  return Array.from({ length: count }, () => {
    const a = rng() * Math.PI * 2
    const r = Math.sqrt(rng())
    return {
      x: cx + Math.cos(a) * rx * r,
      y: cy + Math.sin(a) * ry * r,
      s: 7 + rng() * 14,
      o: 0.25 + rng() * 0.35,
    }
  })
}

function SpotShape({ shape, className }) {
  if (shape.type === 'ellipse') {
    return (
      <ellipse
        className={className}
        cx={shape.cx}
        cy={shape.cy}
        rx={shape.rx}
        ry={shape.ry}
        transform={`rotate(${shape.rot || 0} ${shape.cx} ${shape.cy})`}
      />
    )
  }
  if (shape.type === 'circle') {
    return <circle className={className} cx={shape.cx} cy={shape.cy} r={shape.r} />
  }
  return <polygon className={className} points={shape.points} />
}

function spotCenter(shape) {
  if (shape.type === 'poly') {
    const pts = shape.points.split(' ').map((p) => p.split(',').map(Number))
    const x = pts.reduce((a, p) => a + p[0], 0) / pts.length
    const y = pts.reduce((a, p) => a + p[1], 0) / pts.length
    return { x, y }
  }
  return { x: shape.cx, y: shape.cy }
}

export default function BuurtMap() {
  const [hover, setHover] = useState(null) // { spot, info, x, y }

  // Look up sport/location/link info from the content data by club name.
  const infoByName = useMemo(() => {
    const m = {}
    for (const c of neighbourhood.clubs.items) {
      m[c.name] = { line1: c.sport, line2: c.location, url: c.links[0]?.url }
    }
    for (const o of neighbourhood.organisations.items) {
      m[o.name] = { line1: o.details, line2: null, url: o.links[0]?.url }
    }
    return m
  }, [])

  const woodsEast = useMemo(() => treeDabs(7, 880, 590, 170, 170, 26), [])
  const woodsSW = useMemo(() => treeDabs(13, 280, 700, 210, 120, 24), [])
  const dunesTrees = useMemo(() => treeDabs(29, 210, 110, 190, 90, 14), [])

  const showTip = (spot, evt) => {
    const rect = evt.currentTarget.closest('svg').getBoundingClientRect()
    const c = spotCenter(spot.shape)
    setHover({
      spot,
      info: infoByName[spot.name],
      // convert viewBox coords to on-screen pixels
      x: (c.x / 1200) * rect.width,
      y: (c.y / 840) * rect.height,
    })
  }

  return (
    <div className="relative mt-8 overflow-hidden rounded-2xl border border-beige bg-[#FBF8F1]">
      <svg
        viewBox="0 0 1200 840"
        role="img"
        aria-label="Illustratieve kaart van de buurt met de ligging van de verenigingen"
        className="block w-full"
      >
        <defs>
          {/* Wobbly watercolor edges */}
          <filter id="wc" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="16" />
          </filter>
          <filter id="wcSoft" x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="9" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="24" />
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
          {/* Paper grain */}
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.45 0 0 0 0 0.42 0 0 0 0 0.36 0 0 0 0.5 0" />
          </filter>
          {/* Soft fade to paper at the edges, like an unfinished wash */}
          <radialGradient id="edgeFade" cx="50%" cy="48%" r="72%">
            <stop offset="70%" stopColor="#FBF8F1" stopOpacity="0" />
            <stop offset="100%" stopColor="#FBF8F1" stopOpacity="0.95" />
          </radialGradient>
        </defs>

        {/* ---------------- base washes ---------------- */}
        <g filter="url(#wcSoft)">
          {/* meadow base */}
          <rect x="-30" y="-30" width="1260" height="900" fill="#E9EEDA" />
          {/* dunes / heath top-left */}
          <path d="M -20,-20 L 520,-20 C 500,60 470,140 400,190 C 320,240 180,250 60,240 L -20,250 Z" fill="#E7D8B0" opacity="0.9" />
          {/* golf Groendael */}
          <path d="M 230,110 C 300,90 400,95 445,125 C 460,170 445,215 400,235 C 330,255 260,235 240,200 Z" fill="#C9DCB4" />
          {/* golf Duinzigt / Duingeest */}
          <path d="M 545,140 C 610,125 680,135 700,165 C 710,210 695,250 650,268 C 600,278 555,260 548,220 Z" fill="#C3D8AC" />
          {/* woods east of the renbaan (Landgoed Duindigt) */}
          <path d="M 640,390 C 780,380 980,420 1050,500 C 1090,590 1040,700 950,770 C 840,820 720,790 670,700 C 630,610 615,470 640,390 Z" fill="#8FB585" />
          {/* woods south-west (Clingendael) */}
          <path d="M 60,560 C 200,520 420,540 500,610 C 540,680 500,780 400,830 C 260,860 100,830 50,760 Z" fill="#93B98B" />
          {/* residential top-right */}
          <path d="M 960,-20 L 1230,-20 L 1230,290 C 1130,310 1030,280 990,220 C 960,160 950,60 960,-20 Z" fill="#EDE3CE" />
          {/* residential bottom-right (Marlot) */}
          <path d="M 1000,570 C 1100,550 1200,560 1230,580 L 1230,800 C 1140,810 1040,790 1000,730 Z" fill="#EDE0C8" />
          {/* camping Duinhorst */}
          <path d="M 700,90 C 760,75 820,80 840,105 C 848,140 830,170 790,180 C 745,188 710,170 703,140 Z" fill="#E3DDBE" />
        </g>

        {/* tree dabs */}
        <g filter="url(#wc)">
          {woodsEast.map((t, i) => (
            <circle key={`e${i}`} cx={t.x} cy={t.y} r={t.s} fill="#5F8F60" opacity={t.o} />
          ))}
          {woodsSW.map((t, i) => (
            <circle key={`s${i}`} cx={t.x} cy={t.y} r={t.s} fill="#5C8C5F" opacity={t.o} />
          ))}
          {dunesTrees.map((t, i) => (
            <circle key={`d${i}`} cx={t.x} cy={t.y} r={t.s * 0.8} fill="#9DAF7A" opacity={t.o * 0.8} />
          ))}
        </g>

        {/* ponds */}
        <g filter="url(#wc)">
          <ellipse cx="332" cy="152" rx="36" ry="18" fill="#9FBECD" opacity="0.85" />
          <ellipse cx="912" cy="472" rx="26" ry="16" fill="#9FBECD" opacity="0.8" />
          <ellipse cx="952" cy="602" rx="30" ry="18" fill="#9FBECD" opacity="0.8" />
        </g>

        {/* sports fields */}
        <g filter="url(#wc)">
          {/* hockey cluster (HGC / Groen-Geel / Graaf Willem II) */}
          <rect x="100" y="258" width="100" height="66" fill="#7FB471" opacity="0.9" />
          <rect x="215" y="303" width="90" height="70" fill="#8ABc78" opacity="0.85" />
          <rect x="100" y="348" width="92" height="66" fill="#76AC6B" opacity="0.9" />
          {/* tennis (clay) left */}
          <rect x="78" y="425" width="70" height="38" fill="#D28E6A" opacity="0.8" />
          {/* SVC'08 */}
          <rect x="484" y="618" width="110" height="72" fill="#7FB471" opacity="0.9" />
          {/* Park Marlot tennis */}
          <rect x="524" y="700" width="115" height="60" fill="#D28E6A" opacity="0.8" />
          {/* camping rows */}
          <g fill="#FFFFFF" opacity="0.7">
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3, 4].map((c) => (
                <rect key={`c${r}${c}`} x={715 + c * 22} y={105 + r * 22} width="12" height="9" />
              )),
            )}
          </g>
        </g>

        {/* the renbaan */}
        <g filter="url(#wc)">
          <ellipse cx="760" cy="300" rx="92" ry="212" transform="rotate(20 760 300)" fill="#C89F63" />
          <ellipse cx="760" cy="300" rx="64" ry="182" transform="rotate(20 760 300)" fill="#CBB98E" />
          <ellipse cx="760" cy="300" rx="48" ry="160" transform="rotate(20 760 300)" fill="#BFD3A8" />
          <ellipse cx="768" cy="270" rx="26" ry="70" transform="rotate(20 760 300)" fill="#B79868" opacity="0.7" />
        </g>

        {/* roofs (residential dabs) */}
        <g filter="url(#wc)">
          {[
            [1010, 60], [1060, 100], [1110, 70], [1150, 130], [1040, 170], [1100, 200], [1160, 230],
            [1060, 620], [1110, 650], [1160, 690], [1050, 690], [1110, 730],
            [452, 215], [462, 245], [472, 272],
          ].map(([x, y], i) => (
            <rect key={`r${i}`} x={x} y={y} width="17" height="11" fill="#C97B5A" opacity="0.75" transform={`rotate(${(i * 37) % 40 - 20} ${x} ${y})`} />
          ))}
        </g>

        {/* ---------------- roads ---------------- */}
        <g fill="none" strokeLinecap="round" filter="url(#wc)">
          {/* N440 → Zijdeweg sweep */}
          <path d="M -20,255 C 190,150 400,62 560,52 C 760,42 980,145 1080,305 C 1135,400 1170,480 1215,545" stroke="#D8CCAA" strokeWidth="20" />
          <path d="M -20,255 C 190,150 400,62 560,52 C 760,42 980,145 1080,305 C 1135,400 1170,480 1215,545" stroke="#F6EFDC" strokeWidth="13" />
          {/* N14 spur */}
          <path d="M 838,228 C 930,232 1050,228 1215,240" stroke="#D8CCAA" strokeWidth="15" />
          <path d="M 838,228 C 930,232 1050,228 1215,240" stroke="#F6EFDC" strokeWidth="9" />
          {/* Benoordenhoutseweg */}
          <path d="M 690,860 C 820,765 1000,645 1215,562" stroke="#D8CCAA" strokeWidth="16" />
          <path d="M 690,860 C 820,765 1000,645 1215,562" stroke="#F6EFDC" strokeWidth="10" />
          {/* Waalsdorperlaan */}
          <path d="M 452,286 C 482,360 540,470 572,560 C 592,622 640,706 692,792" stroke="#DDD2B2" strokeWidth="11" />
          <path d="M 452,286 C 482,360 540,470 572,560 C 592,622 640,706 692,792" stroke="#F6EFDC" strokeWidth="6.5" />
          {/* Buurtweg */}
          <path d="M 452,286 C 442,232 452,172 505,118" stroke="#DDD2B2" strokeWidth="9" />
          <path d="M 452,286 C 442,232 452,172 505,118" stroke="#F6EFDC" strokeWidth="5.5" />
          {/* Groenendaal */}
          <path d="M 452,286 C 380,296 290,320 220,348 C 165,370 115,392 70,412" stroke="#DDD2B2" strokeWidth="9" />
          <path d="M 452,286 C 380,296 290,320 220,348 C 165,370 115,392 70,412" stroke="#F6EFDC" strokeWidth="5.5" />
          {/* Van Brienenlaan */}
          <path d="M 572,560 C 520,588 468,614 424,652 C 394,678 372,704 362,736" stroke="#DDD2B2" strokeWidth="8" />
          <path d="M 572,560 C 520,588 468,614 424,652 C 394,678 372,704 362,736" stroke="#F6EFDC" strokeWidth="5" />
          {/* Duindigt lane */}
          <path d="M 705,468 C 748,520 790,562 826,612 C 862,660 906,684 952,702" stroke="#DDD2B2" strokeWidth="7" />
          <path d="M 705,468 C 748,520 790,562 826,612 C 862,660 906,684 952,702" stroke="#F6EFDC" strokeWidth="4.5" />
        </g>

        {/* ---------------- labels ---------------- */}
        <g
          fontStyle="italic"
          fill="#5A7265"
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        >
          <text x="185" y="150" fontSize="15" transform="rotate(-27 185 150)">N440</text>
          <text x="1035" y="255" fontSize="15" transform="rotate(56 1035 255)">Zijdeweg</text>
          <text x="880" y="742" fontSize="15" transform="rotate(-33 880 742)">Benoordenhoutseweg</text>
          <text x="508" y="452" fontSize="15" transform="rotate(66 508 452)">Waalsdorperlaan</text>
          <text x="428" y="212" fontSize="14" transform="rotate(-80 428 212)">Buurtweg</text>
          <text x="238" y="322" fontSize="14" transform="rotate(-16 238 322)">Groenendaal</text>
          <text x="438" y="640" fontSize="14" transform="rotate(-33 438 640)">Van Brienenlaan</text>
          <text x="812" y="588" fontSize="13" transform="rotate(48 812 588)">Duindigt</text>
          <text x="192" y="700" fontSize="17" opacity="0.85">Landgoed Clingendael</text>
          <text x="150" y="90" fontSize="16" opacity="0.8">Duinen</text>
          <text x="596" y="188" fontSize="13" opacity="0.85">Duingeest</text>
          <text x="700" y="128" fontSize="12" opacity="0.8">Camping Duinhorst</text>
        </g>

        {/* paper grain + soft edges */}
        <rect x="0" y="0" width="1200" height="840" filter="url(#grain)" opacity="0.05" pointerEvents="none" />
        <rect x="0" y="0" width="1200" height="840" fill="url(#edgeFade)" pointerEvents="none" />

        {/* ---------------- interactive vlakken ---------------- */}
        <g>
          {SPOTS.map((spot) => {
            const info = infoByName[spot.name]
            const c = spotCenter(spot.shape)
            const isHover = hover?.spot.name === spot.name
            return (
              <a
                key={spot.name}
                href={info?.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${spot.name} — website openen`}
                onMouseEnter={(e) => showTip(spot, e)}
                onMouseLeave={() => setHover(null)}
                onFocus={(e) => showTip(spot, e)}
                onBlur={() => setHover(null)}
                style={{ cursor: 'pointer' }}
              >
                <SpotShape
                  shape={spot.shape}
                  className={`transition-all duration-200 ${
                    isHover
                      ? 'fill-forest/30 stroke-forest'
                      : 'fill-forest/10 stroke-forest/40'
                  }`}
                />
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={isHover ? 7 : 5.5}
                  className="fill-forest stroke-white transition-all duration-200"
                  strokeWidth="2"
                />
              </a>
            )
          })}
        </g>
      </svg>

      {/* tooltip */}
      {hover && hover.info && (
        <div
          className="pointer-events-none absolute z-10 w-60 -translate-x-1/2 rounded-xl bg-ink px-4 py-3 text-cream shadow-lg"
          style={{
            left: Math.min(Math.max(hover.x, 130), 99999),
            top: hover.y,
            transform: `translate(-50%, ${hover.y > 120 ? 'calc(-100% - 14px)' : '18px'})`,
          }}
        >
          <p className="font-serif text-sm font-semibold leading-snug">{hover.spot.name}</p>
          {hover.info.line1 && <p className="mt-1 text-xs text-cream/75">{hover.info.line1}</p>}
          {hover.info.line2 && <p className="text-xs text-cream/75">{hover.info.line2}</p>}
          <p className="mt-1.5 text-xs font-medium text-[#8FCCAA]">Klik voor de website ↗</p>
        </div>
      )}

      <p className="border-t border-beige px-5 py-3 text-xs text-sage">
        Illustratieve kaart van de buurt — beweeg over een vlak voor info, klik om naar de website te gaan.
      </p>
    </div>
  )
}
