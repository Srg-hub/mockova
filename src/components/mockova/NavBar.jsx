import { useState } from 'react'
import { motion } from 'motion/react'
import Logo from './Logo.jsx'

/** Floating pill nav. A soft pill follows the hovered link (motion layoutId). */
export default function NavBar({ links = [], children }) {
  const [hover, setHover] = useState(null)
  return (
    <nav className="mk-nav" aria-label="Main">
      <Logo />
      <div className="mk-nav-links" onPointerLeave={() => setHover(null)}>
        {links.map((l) => (
          <a key={l.label} href={l.href || '#'} className="mk-nav-link mk-focus" aria-current={l.current ? 'page' : undefined}
            onPointerEnter={() => setHover(l.label)} onFocus={() => setHover(l.label)} onBlur={() => setHover(null)}
            style={{ position: 'relative' }}>
            {hover === l.label && (
              <motion.span layoutId="mk-nav-pill" className="mk-nav-pill" aria-hidden="true"
                style={{ width: '100%', left: 0, top: 0, bottom: 0, opacity: 1, zIndex: 0, transition: 'none' }}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
            )}
            <span style={{ position: 'relative', zIndex: 1 }}>{l.label}</span>
          </a>
        ))}
      </div>
      <div className="mk-nav-actions">{children}</div>
    </nav>
  )
}
