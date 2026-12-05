import { useState } from 'react'
import { motion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1]

/** Day tabs with a dark thumb that slides (motion layoutId); time pills rise in a stagger and the picked one pops. */
export default function SlotPicker({ days = [], defaultDay = 0, defaultValue = null, note, onChange }) {
  const [day, setDay] = useState(defaultDay)
  const [val, setVal] = useState(defaultValue)
  const cur = days[day] ?? { slots: [] }

  const pick = (slot) => {
    const key = `${day}|${slot.time}`
    const next = val === key ? null : key
    setVal(next)
    onChange?.(next ? { day: days[day], time: slot.time } : null)
  }

  return (
    <div className="mk-slots">
      <div className="mk-days" role="tablist" aria-label="Day">
        {days.map((d, i) => (
          <button key={d.label} role="tab" type="button" className="mk-day mk-focus" aria-selected={i === day} onClick={() => setDay(i)}>
            {i === day && (
              <motion.span layoutId="mk-day-thumb" className="mk-days-thumb" aria-hidden="true"
                style={{ width: '100%', left: 0, top: 0, bottom: 0, transition: 'none' }} transition={{ duration: 0.32, ease: EASE }} />
            )}
            <span className="relative">{d.label}</span>
            <small className="relative">{d.date}</small>
          </button>
        ))}
      </div>
      <div className="mk-times" role="group" aria-label={`Times on ${cur.label ?? ''}`} key={`d${day}`}>
        {cur.slots.map((s, i) => {
          const key = `${day}|${s.time}`
          const on = val === key
          const off = s.state && s.state !== 'open'
          const tag = { held: 'Held', booked: 'Booked', soon: 'Too soon' }[s.state]
          return (
            <button key={key} type="button" className="mk-time mk-focus" style={{ animationDelay: `${i * 45}ms` }}
              disabled={off} aria-pressed={on} onClick={() => pick(s)}>
              {on && (
                <svg className="mk-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.2 4.2L19 7" />
                </svg>
              )}
              {s.time}
              {tag && <small>{tag}</small>}
            </button>
          )
        })}
      </div>
      {note && <p className="mk-slots-note">{note}</p>}
    </div>
  )
}
