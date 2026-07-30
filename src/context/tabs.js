import { createContext, useContext } from 'react'

// Lightweight tab navigation shared across the app. `active` is the id of the
// currently shown section; `goTab(id)` switches to it (and scrolls the content
// into view). Any component — nav, hero, an in-content button — can call goTab
// without prop-drilling.
export const TabContext = createContext({ active: 'actueel', goTab: () => {} })

export const useTabs = () => useContext(TabContext)
