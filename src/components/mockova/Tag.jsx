import Icon from './Icon.jsx'
import { cx } from './util.js'

export default function Tag({ tone = 'soft', icon, className, children }) {
  return (
    <span className={cx('mk-tag', tone !== 'soft' && `mk-tag-${tone}`, className)}>
      {icon && <Icon name={icon} size={14} />}
      {children}
    </span>
  )
}
