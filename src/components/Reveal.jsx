import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { TAGLINE, SENT_HINDI, NAME, FROM_HINDI } from '../content'

const HAPPY = 'HAPPY NEW YEAR'.split(' ')

export default function Reveal({ onNext, reduced }) {
  const [canContinue, setCanContinue] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setCanContinue(true), 7000)
    const t2 = setTimeout(onNext, 15000) // gentle auto-advance
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onNext])

  return (
    <motion.section
      className="stage center reveal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.9 }}
    >
      <motion.div
        className="flash"
        aria-hidden="true"
        initial={{ opacity: 0.95 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />
      <div className="reveal-glow" aria-hidden="true" />

      <h2 className="happy" aria-label="Happy New Year 2027">
        {HAPPY.map((word, wi) => (
          <span className="happy-word" key={wi} aria-hidden="true">
            {word.split('').map((ch, i) => (
              <motion.span
                key={i}
                className="letter"
                initial={{ opacity: 0, y: 40, rotateX: -80 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.9 + wi * 0.55 + i * 0.06, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
        ))}
      </h2>

      <motion.div
        className="year"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.2, filter: 'blur(24px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ delay: 2.6, duration: reduced ? 0.4 : 1.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.span
          animate={reduced ? {} : { textShadow: [
            '0 0 20px rgba(255,200,90,0.5), 0 0 60px rgba(255,170,40,0.3)',
            '0 0 40px rgba(255,220,130,0.9), 0 0 120px rgba(255,170,40,0.6)',
            '0 0 20px rgba(255,200,90,0.5), 0 0 60px rgba(255,170,40,0.3)',
          ] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        >
          2027
        </motion.span>
      </motion.div>

      <motion.p
        className="reveal-tagline"
        initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 4.2, duration: 1.4 }}
      >
        {TAGLINE}
      </motion.p>

      <motion.div
        className="reveal-from"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 5.6, duration: 1.4, ease: 'easeOut' }}
      >
        <span className="from-hindi-sm">{SENT_HINDI}</span>
        <span className="from-line">
          <strong className="raju-sm">{NAME}</strong> {FROM_HINDI} <span aria-hidden="true">❤️</span>
        </span>
      </motion.div>

      <motion.button
        type="button"
        className="scroll-hint"
        onClick={onNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: canContinue ? 1 : 0, y: canContinue ? [0, 6, 0] : 0 }}
        transition={{ opacity: { duration: 0.8 }, y: { duration: 1.8, repeat: Infinity } }}
        style={{ pointerEvents: canContinue ? 'auto' : 'none' }}
        aria-label="Continue"
      >
        <ChevronDown size={26} />
      </motion.button>
    </motion.section>
  )
}
