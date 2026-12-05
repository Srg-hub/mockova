import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { prefersReducedMotion } from './util.js'

// Timings from business-rules.md: expert approves at least 24h before, student pays at least 12h before.
const DEFAULT_STEPS = [
  { title: 'Requested', hint: 'Expert has until 24 h before' },
  { title: 'Approved', hint: 'Pay by 12 h before' },
  { title: 'Paid', hint: 'Slot confirmed' },
  { title: 'Interview', hint: '60 minutes, live' },
  { title: 'Feedback', hint: 'Private sheet from the expert' },
]

export default function BookingSteps({ current = 0, steps = DEFAULT_STEPS }) {
  const [shown, setShown] = useState(prefersReducedMotion() ? current : 0)
  useEffect(() => {
    const t = setTimeout(() => setShown(current), 120)
    return () => clearTimeout(t)
  }, [current])
  const pct = steps.length > 1 ? (shown / (steps.length - 1)) * 80 : 0
  return (
    <ol className="mk-steps" aria-label="Booking progress">
      <span className="mk-steps-track" aria-hidden="true" />
      <span className="mk-steps-fill" style={{ width: `${pct}%` }} aria-hidden="true" />
      {steps.map((s, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'todo'
        return (
          <li key={s.title} className="mk-step" data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="mk-step-dot">{state === 'done' ? <Icon name="check" size={16} /> : i + 1}</span>
            <b>{s.title}</b>
            {s.hint && <span>{s.hint}</span>}
          </li>
        )
      })}
    </ol>
  )
}
