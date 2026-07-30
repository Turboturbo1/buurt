import { nav } from '../data/content'
import { useTabs } from '../context/tabs'

// Tab bar matching the original: sits below the hero in the page flow and
// sticks to the top of the viewport once you scroll past it. Horizontally
// scrollable on small screens instead of collapsing into a hamburger menu.
export default function TabBar() {
  const { active, goTab } = useTabs()

  return (
    <div className="sticky top-0 z-30 border-b border-beige bg-cream/95 backdrop-blur">
      <div className="scrollbar-none mx-auto flex max-w-content overflow-x-auto px-4">
        {/* Inner wrapper centers the group when there is room; the outer
            overflow container still allows scrolling on small screens. */}
        <div className="mx-auto flex gap-2">
          {nav.map((item) => {
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                onClick={() => goTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap border-b-2 px-4 py-4 text-center text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-forest text-forest'
                    : 'border-transparent text-sage hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
