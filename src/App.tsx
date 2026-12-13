import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Lesson } from '../content'
import { lessonForToday, useSettings } from './lib/db/progress'
import { Home } from './features/progress/Home'
import { Session } from './features/session/Session'
import { Placement } from './features/placement/Placement'
import { Settings } from './features/settings/Settings'
import { SettingsContext } from './ui/settings-context'
import { onVoicesReady } from './lib/speech/tts'

type View = { name: 'home' } | { name: 'session'; lesson: Lesson } | { name: 'placement' } | { name: 'settings' }

export default function App() {
  const settings = useSettings()
  const [view, setView] = useState<View>({ name: 'home' })

  useEffect(() => onVoicesReady(() => {}), [])

  const start = async () => {
    const { lesson } = await lessonForToday()
    if (lesson) setView({ name: 'session', lesson })
  }
  const home = () => setView({ name: 'home' })

  return (
    <SettingsContext.Provider value={settings}>
      <div className="mx-auto max-w-4xl px-4 py-6">
        <header className="mb-6 flex items-center justify-between">
          <button onClick={home} className="font-mono text-lg font-bold">
            <span className="text-violet-400">~/</span>ingles-facil
            <span className="animate-pulse text-emerald-400">_</span>
          </button>
          <span className="font-mono text-xs text-zinc-500">v0.1 · 1h/dia</span>
        </header>
        <AnimatePresence mode="wait">
          <motion.main key={view.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            {view.name === 'home' && <Home onStart={start} onPlacement={() => setView({ name: 'placement' })} onSettings={() => setView({ name: 'settings' })} />}
            {view.name === 'session' && <Session lesson={view.lesson} onExit={home} />}
            {view.name === 'placement' && <Placement onExit={home} />}
            {view.name === 'settings' && <Settings onExit={home} />}
          </motion.main>
        </AnimatePresence>
      </div>
    </SettingsContext.Provider>
  )
}
