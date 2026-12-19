import { motion } from 'framer-motion'
import GlowButton from './GlowButton'
import { JOURNEY } from '../content'

export default function Portal({ onNext, reduced }) {
  return (
    <motion.section
      className="stage center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      // Portal swallows the screen: scale up + white-gold flash
      exit={{ opacity: 0, scale: 2.2, filter: 'brightness(3) blur(8px)' }}
      transition={{ duration: 1 }}
    >
      <div className="portal-wrap" aria-hidden="true">
        <motion.div
          className="portal-ring r1"
          animate={reduced ? {} : { rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="portal-ring r2"
          animate={reduced ? {} : { rotate: -360 }}
          transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="portal-core"
          initial={{ scale: 0.2, opacity: 0 }}
          animate={reduced ? { scale: 1, opacity: 1 } : { scale: [0.9, 1.06, 0.9], opacity: 1 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="portal-text">
        {JOURNEY.lines.map((l, i) => (
          <motion.p
            key={i}
            className={i === 0 ? 'lead' : 'sub'}
            initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.9 + i * 1.5, duration: 1.2 }}
          >
            {l}
          </motion.p>
        ))}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.6, duration: 1 }}
        >
          <GlowButton onClick={onNext}>{JOURNEY.cta}</GlowButton>
        </motion.div>
      </div>
    </motion.section>
  )
}
