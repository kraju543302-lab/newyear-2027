import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { FINAL, TAGLINE, SENT_HINDI, LOVE_LINE, NAME, FROM_HINDI, FROM_EN } from '../content'

const fade = (delay, y = 16) => ({
  initial: { opacity: 0, y, filter: 'blur(10px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { delay, duration: 1.4, ease: 'easeOut' },
})

export default function Finale({ onRestart, reduced }) {
  return (
    <motion.section
      className="stage scroll"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.4 }}
    >
      <div className="aurora" aria-hidden="true" />
      <div className="finale">
        <motion.h2 className="finale-title" {...fade(0.5)}>
          HAPPY NEW YEAR <span>2027</span>
        </motion.h2>

        <motion.p className="finale-tagline" {...fade(1.6)}>{TAGLINE}</motion.p>

        <motion.div className="finale-rule" aria-hidden="true"
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 2.8, duration: 1.4 }} />

        <motion.p className="finale-hindi" {...fade(3.2)}>{SENT_HINDI}</motion.p>
        <motion.p className="finale-love" {...fade(4.4)}>{LOVE_LINE}</motion.p>

        <div className="finale-sign" aria-label={`${NAME} ${FROM_HINDI}`}>
          <motion.span className="heart" aria-hidden="true"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 5.4, type: 'spring', stiffness: 160, damping: 10 }}>❤️</motion.span>
          <span className="raju-row" aria-hidden="true">
            {NAME.split('').map((ch, i) => (
              <motion.span key={i} className="raju-letter"
                initial={{ opacity: 0, y: 30, scale: 0.6, filter: 'blur(14px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ delay: 5.6 + i * 0.28, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
                {ch}
              </motion.span>
            ))}
          </span>
          <motion.span className="from-hindi" aria-hidden="true"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 7, duration: 1.2 }}>
            {FROM_HINDI}
          </motion.span>
          <motion.span className="heart" aria-hidden="true"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 7.4, type: 'spring', stiffness: 160, damping: 10 }}>❤️</motion.span>
        </div>

        <motion.p className="finale-from" {...fade(8)}>{FROM_EN}</motion.p>
        <motion.p className="finale-thanks" {...fade(9)}>{FINAL.thanks}</motion.p>

        <motion.button type="button" className="text-link" onClick={onRestart}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 10, duration: 1 }}>
          <RotateCcw size={14} aria-hidden="true" /> Replay the journey
        </motion.button>
      </div>
    </motion.section>
  )
}
