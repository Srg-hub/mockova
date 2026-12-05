import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { prefersReducedMotion } from './util.js'

const NOTES = [
  { who: 'Arjun', text: 'Great STAR answer. Now add a number.' },
  { who: 'Meera', text: 'Explain the trade-off, not just the fix.' },
  { who: 'Daniel', text: 'Your project story landed well.' },
  { who: 'Rosa', text: 'Slow down on the intro. You have time.' },
]

/** Expert notes that pop in beside the orbit, one at a time, like live feedback. Decorative. */
export default function FeedbackBubbles({ notes = NOTES, interval = 3000 }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion()) return
    const t = setInterval(() => setI((n) => (n + 1) % notes.length), interval)
    return () => clearInterval(t)
  }, [notes.length, interval])
  const n = notes[i]
  const side = i % 2 ? 'mk-bubble-left' : 'mk-bubble-right'
  return (
    <div className="mk-bubbles" aria-hidden="true">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          className={`mk-bubble ${side}`}
          initial={{ opacity: 0, y: 14, scale: 0.85, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, scale: 0.95, filter: 'blur(4px)' }}
          transition={{ type: 'spring', stiffness: 380, damping: 26 }}
        >
          <b>{n.who}</b>
          <span>{n.text}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
