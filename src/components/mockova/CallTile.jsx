import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import StatusChip from './StatusChip.jsx'

const pad = (n) => String(n).padStart(2, '0')

/** Live interview tile. Recording shows only when both people agreed (BR-INT). */
export default function CallTile({ photo, selfPhoto, name, role, recording = false, startAt = 0 }) {
  const [sec, setSec] = useState(startAt)
  const [muted, setMuted] = useState(false)
  const [camOff, setCamOff] = useState(false)
  useEffect(() => {
    const id = setInterval(() => setSec((s) => Math.min(s + 1, 3600)), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <section className="mk-call" aria-label={`Live interview with ${name}`}>
      <img src={photo} alt="" />
      <div className="mk-call-top">
        <StatusChip status="live" />
        <span className="mk-call-timer" role="timer" aria-live="off">
          {pad(Math.floor(sec / 60))}:{pad(sec % 60)}<span> / 60:00</span>
        </span>
      </div>
      {selfPhoto && <div className="mk-call-self"><img src={selfPhoto} alt="Your camera" /></div>}
      <div className="mk-call-bottom">
        <div className="mk-call-who"><b>{name}</b><span>{role}</span></div>
        <span className="mk-call-rec">
          {recording ? <><span className="mk-dot" aria-hidden="true" />Recording, both agreed</> : 'Not recorded'}
        </span>
        <div className="mk-call-tray">
          <button type="button" className="mk-call-btn mk-focus" aria-pressed={muted} aria-label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted(!muted)}>
            <Icon name="mic" size={18} />
          </button>
          <button type="button" className="mk-call-btn mk-focus" aria-pressed={camOff} aria-label={camOff ? 'Turn camera on' : 'Turn camera off'} onClick={() => setCamOff(!camOff)}>
            <Icon name="cam" size={18} />
          </button>
          <button type="button" className="mk-call-btn mk-call-btn-leave mk-focus">Leave</button>
        </div>
      </div>
    </section>
  )
}
