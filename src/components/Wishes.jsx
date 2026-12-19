import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, Share2, Gift, Check } from 'lucide-react'
import GlowButton from './GlowButton'
import { SURPRISE, WISHES, WISH_CLOSING, SIGNATURE, SHARE } from '../content'
import { sfx } from '../engine/audio'

// Stage 4 (wishes) + Stage 5 (interactions) share one scrollable scene.
export default function Wishes({ onFinish, onCelebrate, reduced }) {
  const [showActions, setShowActions] = useState(false)
  const [surprise, setSurprise] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(0)

  const perLine = reduced ? 0.2 : 1.6
  const total = (WISHES.length + 1) * perLine + 0.8

  useEffect(() => {
    const t = setTimeout(() => setShowActions(true), total * 1000)
    return () => clearTimeout(t)
  }, [total])
  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const flash = useCallback((msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2600)
  }, [])

  const share = async () => {
    sfx.click()
    const url = window.location.href
    const data = { title: SHARE.title, text: SHARE.text, url }
    try {
      if (navigator.share) {
        await navigator.share(data)
        return
      }
      throw new Error('no-share')
    } catch (err) {
      if (err && err.name === 'AbortError') return // user closed the sheet
      try {
        await navigator.clipboard.writeText(`${SHARE.text} ${url}`)
        flash('Link copied. Share the happiness!')
      } catch {
        // Last-resort fallback for older browsers
        const ta = document.createElement('textarea')
        ta.value = `${SHARE.text} ${url}`
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        try { document.execCommand('copy'); flash('Link copied. Share the happiness!') }
        catch { flash('Copy this page link to share it.') }
        document.body.removeChild(ta)
      }
    }
  }

  const celebrate = () => { sfx.click(); onCelebrate() }
  const reveal = () => { sfx.sparkle(); setSurprise(true) }

  return (
    <motion.section
      className="stage scroll"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}
      transition={{ duration: 1 }}
    >
      <div className="floaters" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.span
            key={i}
            className="floater"
            style={{ left: `${(i * 97) % 100}%`, animationDelay: `${i * 0.9}s` }}
          />
        ))}
      </div>

      <div className="wishes">
        <motion.div
          className="ornament"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2 }}
          aria-hidden="true"
        />
        {WISHES.map((line, i) => (
          <motion.p
            key={i}
            className={`wish ${i === WISHES.length - 1 ? 'wish-strong' : ''}`}
            initial={{ opacity: 0, y: 22, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.5 + i * perLine, duration: 1.3, ease: 'easeOut' }}
          >
            {line}
          </motion.p>
        ))}
        <motion.p
          className="closing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 + WISHES.length * perLine, duration: 1.4 }}
        >
          {WISH_CLOSING}
        </motion.p>

        <AnimatePresence>
          {surprise && (
            <motion.div
              className="surprise"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9 }}
            >
              <span className="eyebrow">{SURPRISE.title}</span>
              <p>{SURPRISE.text}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showActions && (
            <motion.div
              className="actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
            >
              <GlowButton icon={Sparkles} onClick={celebrate}>Celebrate Again</GlowButton>
              <GlowButton icon={Share2} variant="ghost" onClick={share}>Send Happiness</GlowButton>
              {!surprise && (
                <GlowButton icon={Gift} variant="ghost" onClick={reveal}>One More Surprise</GlowButton>
              )}
              <button type="button" className="text-link" onClick={() => { sfx.click(); onFinish() }}>
                Finish
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <span className="sr-only">{SIGNATURE}</span>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <Check size={16} /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
