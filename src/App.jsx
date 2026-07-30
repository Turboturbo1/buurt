import { useCallback, useState } from 'react'
import Hero from './components/Hero'
import TabBar from './components/TabBar'
import News from './components/News'
import Neighbourhood from './components/Neighbourhood'
import Agenda from './components/Agenda'
import Principles from './components/Principles'
import Announcements from './components/Announcements'
import Association from './components/Association'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { TabContext } from './context/tabs'

// One component per tab, keyed by the nav id.
const SECTIONS = {
  actueel: News,
  'de-buurt': Neighbourhood,
  agenda: Agenda,
  uitgangspunten: Principles,
  bekendmakingen: Announcements,
  vereniging: Association,
  contact: Contact,
}

export default function App() {
  const [active, setActive] = useState('actueel')

  const goTab = useCallback((id) => {
    if (!SECTIONS[id]) return
    setActive(id)
    // #tab-content is always mounted (only its contents swap), so scroll right
    // away; its position under the sticky tab bar doesn't depend on the render.
    document.getElementById('tab-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const ActiveSection = SECTIONS[active]

  return (
    <TabContext.Provider value={{ active, goTab }}>
      <main>
        <Hero />
        <TabBar />
        {/* Only the active tab's section renders. scroll-mt keeps the heading
            clear of the sticky tab bar when we scroll to it. */}
        <div id="tab-content" className="scroll-mt-14">
          <ActiveSection />
        </div>
      </main>
      <Footer />
    </TabContext.Provider>
  )
}
