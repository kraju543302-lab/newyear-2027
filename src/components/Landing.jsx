import { motion } from 'framer-motion'
import GlowButton from './GlowButton'
import { LANDING } from '../content'

const words = LANDING.headline.split(' ')

export default function Landing({ onNext }) {
  return (
    <motion.section
      className="stage center"
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
    >
      <div className="aurora" aria-hidden="true" />
      <h1 className="mystery">
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="word"
            initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.8 + i * 0.28, duration: 1.1, ease: 'easeOut' }}
          >
            {w}&nbsp;
          </motion.span>
        ))}
      </h1>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 + words.length * 0.28 + 0.6, duration: 1 }}
      >
        <GlowButton onClick={onNext}>{LANDING.cta}</GlowButton>
      </motion.div>
    </motion.section>
  )
}
