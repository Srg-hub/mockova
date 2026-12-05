export default function Logo({ inverse = false, href = '#/' }) {
  return (
    <a className="mk-logo mk-focus" href={href} style={inverse ? { color: '#eef3ec' } : undefined}>
      <span className="mk-logo-mark" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="7" fill="none" stroke="#d4f06a" strokeWidth="2.4" strokeDasharray="30 14" strokeLinecap="round" />
          <circle cx="10" cy="10" r="2.4" fill="#ff9772" />
        </svg>
      </span>
      Mockova
    </a>
  )
}
