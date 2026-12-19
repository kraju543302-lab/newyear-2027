import { useCallback, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Starfield from './components/Starfield'
import FireworksLayer from './components/FireworksLayer'
import SoundToggle from './components/SoundToggle'
import Landing from './components/Landing'
import Portal from './components/Portal'
import Reveal from './components/Reveal'
import Wishes from './components/Wishes'
import Finale from './components/Finale'
import { useReducedMotion } from './hooks/useReducedMotion'
import { sfx } from './engine/audio'

export default function App() {
  const [stage, setStage] = useState('landing')
  const reduced = useReducedMotion()
  const fw = useRef(null)

  const toPortal = useCallback(() => { sfx.click(); sfx.whoosh(); setStage('portal') }, [])

  const toReveal = useCallback(() => {
    sfx.whoosh()
    setStage('reveal')
    // Fireworks start as the screen transition lands.
    setTimeout(() => { sfx.chime(); fw.current?.show({ rocketsCount: 10 }) }, 900)
    setTimeout(() => fw.current?.startAuto(2200), 3500)
  }, [])

  const toWishes = useCallback(() => {
    setStage((s) => (s === 'reveal' ? 'wishes' : s))
  }, [])

  const celebrate = useCallback(() => fw.current?.show({ rocketsCount: 9 }), [])

  const toFinale = useCallback(() => {
    fw.current?.stopAuto()
    setStage('finale')
  }, [])

  const restart = useCallback(() => {
    fw.current?.stopAuto()
    setStage('landing')
  }, [])

  return (
    <div className="app">
      <Starfield reduced={reduced} />
      <FireworksLayer ref={fw} reduced={reduced} />
      <SoundToggle />
      <main className="viewport">
        <AnimatePresence mode="wait">
          {stage === 'landing' && <Landing key="landing" onNext={toPortal} />}
          {stage === 'portal' && <Portal key="portal" onNext={toReveal} reduced={reduced} />}
          {stage === 'reveal' && <Reveal key="reveal" onNext={toWishes} reduced={reduced} />}
          {stage === 'wishes' && <Wishes key="wishes" onCelebrate={celebrate} onFinish={toFinale} reduced={reduced} />}
          {stage === 'finale' && <Finale key="finale" onRestart={restart} reduced={reduced} />}
        </AnimatePresence>
      </main>
    </div>
  )
}
