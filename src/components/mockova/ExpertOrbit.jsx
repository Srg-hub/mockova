import Icon from './Icon.jsx'

/** Expert faces travel a ring once every 48s with motion-blur trails; hover pauses it. Decorative. */
export default function ExpertOrbit({ experts = [], size = 460, centerTitle = '60:00', centerLabel = 'one hour, one real expert', label = 'Experts available for live mock interviews', chips = [] }) {
  const r = size * 0.42 - 22
  const c = size / 2
  const arc = (a0, a1) => {
    const p0 = [c + r * Math.cos(a0), c + r * Math.sin(a0)]
    const p1 = [c + r * Math.cos(a1), c + r * Math.sin(a1)]
    return `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${r} ${r} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`
  }
  const trails = []
  experts.forEach((_, i) => {
    const a = (i / experts.length) * Math.PI * 2 - Math.PI / 2
    for (let k = 0; k < 6; k++) {
      const a1 = a - 0.08 - k * 0.07
      trails.push(
        <path key={`${i}-${k}`} d={arc(a1 - 0.09, a1)} stroke="var(--forest)" strokeOpacity={(0.5 - k * 0.08).toFixed(2)}
          strokeWidth={30 - k * 3} fill="none" strokeLinecap="round" />,
      )
    }
  })
  return (
    <div className="mk-orbit" style={{ '--size': `${size}px` }} role="img" aria-label={label}>
      <span className="mk-orbit-ring" style={{ borderWidth: `${Math.round(size * 0.095)}px` }} />
      <span className="mk-orbit-ring-inner" />
      <div className="mk-orbit-spin">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position: 'absolute', inset: 0, filter: 'blur(7px)' }} aria-hidden="true">
          {trails}
        </svg>
        {experts.map((p, i) => {
          const rad = ((i / experts.length) * 360 - 90) * (Math.PI / 180)
          return (
            <div key={i} className="mk-orbit-sat" style={{ transform: `translate(${(r * Math.cos(rad)).toFixed(1)}px,${(r * Math.sin(rad)).toFixed(1)}px)` }}>
              <div className="mk-orbit-face"><img src={p.photo} alt="" /></div>
            </div>
          )
        })}
      </div>
      <div className="mk-orbit-center">
        <i aria-hidden="true" />
        <b>{centerTitle}</b>
        <span>{centerLabel}</span>
      </div>
      {chips.map((ch, i) => (
        <span key={i} className="mk-orbit-chip" style={{ animationDelay: `${i * -2.4}s`, ...ch.style }}>
          {ch.live ? <span className="mk-dot" aria-hidden="true" /> : <Icon name={ch.icon || 'verified'} size={16} />}
          {ch.text}
        </span>
      ))}
    </div>
  )
}
