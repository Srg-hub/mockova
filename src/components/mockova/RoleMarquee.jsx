/** A slow strip of the roles students practice for. Pauses on hover. Decorative. */
export default function RoleMarquee({ items = ['Software engineer', 'Data analyst', 'Product manager', 'Frontend developer', 'Business analyst', 'Core electronics', 'Consulting', 'UI designer', 'DevOps', 'Finance analyst'] }) {
  const row = [...items, ...items]
  return (
    <div className="mk-marquee" aria-hidden="true">
      <div className="mk-marquee-track">
        {row.map((t, k) => (
          <span key={k} className="mk-marquee-item">
            <svg width="14" height="14" viewBox="0 0 20 20"><circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="26 12" strokeLinecap="round" /></svg>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
