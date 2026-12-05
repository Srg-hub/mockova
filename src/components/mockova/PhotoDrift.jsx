/** Photo columns that glide in opposite directions; hover pauses them. Decorative. */
export default function PhotoDrift({ columns = [], height, speed = 48 }) {
  return (
    <div className="mk-drift" style={height ? { height } : undefined} aria-hidden="true">
      {columns.map((col, i) => (
        <div key={i} className="mk-drift-col" data-dir={i % 2 ? 'down' : 'up'} style={{ animationDuration: `${speed + i * 6}s` }}>
          {[...col, ...col].map((src, j) => <img key={j} src={src} alt="" loading="lazy" />)}
        </div>
      ))}
    </div>
  )
}
