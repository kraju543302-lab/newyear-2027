import { motion } from 'framer-motion'

export default function GlowButton({ children, onClick, icon: Icon, variant = 'primary', ...rest }) {
  return (
    <motion.button
      type="button"
      className={`glow-btn ${variant}`}
      onClick={onClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      {...rest}
    >
      {Icon && <Icon size={18} aria-hidden="true" />}
      <span>{children}</span>
    </motion.button>
  )
}
