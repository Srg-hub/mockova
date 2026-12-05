import Magnet from '../reactbits/Magnet.jsx'
import { cx } from './util.js'

/**
 * lime = the one main action per view; ink = strong secondary; ghost = quiet;
 * live = join a live call; danger = destructive.
 * `magnetic` wraps the button in React Bits <Magnet>: it leans toward the cursor and springs back.
 * Use it on hero and key calls to action only.
 */
export default function Button({ variant = 'ink', size = 'md', magnetic = false, href, as, className, children, type, ...rest }) {
  const Tag = as || (href ? 'a' : 'button')
  const el = (
    <Tag
      className={cx('mk-btn', `mk-btn-${variant}`, size !== 'md' && `mk-btn-${size}`, className)}
      href={href}
      type={Tag === 'button' ? type || 'button' : undefined}
      {...rest}
    >
      <span className="mk-btn-label">
        {variant === 'live' && <span className="mk-dot" aria-hidden="true" />}
        {children}
      </span>
    </Tag>
  )
  if (!magnetic) return el
  return (
    <Magnet padding={70} magnetStrength={3.5} maxOffset={14} spring={{ stiffness: 220, damping: 18, mass: 1 }}>
      {el}
    </Magnet>
  )
}
