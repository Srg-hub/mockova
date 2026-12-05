export default function Rating({ value = 0, count }) {
  const v = Math.max(0, Math.min(5, value))
  return (
    <span className="mk-rating" aria-label={`${v.toFixed(1)} out of 5${count ? `, ${count} reviews` : ''}`}>
      <span className="mk-stars" aria-hidden="true">
        <span className="mk-stars-base">★★★★★</span>
        <span className="mk-stars-fill" style={{ width: `${(v / 5) * 100}%` }}>★★★★★</span>
      </span>
      <span aria-hidden="true">{v.toFixed(1)}</span>
      {count != null && <span className="mk-rating-count" aria-hidden="true">({count})</span>}
    </span>
  )
}
