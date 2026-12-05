import SpotlightCard from '../reactbits/SpotlightCard.jsx'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import Rating from './Rating.jsx'
import Tag from './Tag.jsx'

/** Expert result card. React Bits SpotlightCard puts a lime light under the cursor; the card lifts on hover. */
export default function ExpertCard({ photo, name, role, company, years, verified, rating, reviews, price, nextSlot, tags = [], onBook }) {
  return (
    <SpotlightCard theme="light" spotlightColor="#d4f06a" intensity={0.9} spotlightSize={220} borderGlow={0.9}
      className="mk-ecard mk-ecard-rb !p-4 !rounded-[14px] !overflow-visible" style={{ '--spotlight-card-surface': 'var(--paper)', '--spotlight-card-border': 'var(--line)', '--spotlight-card-shadow': 'none' }}>
      <article>
        <div className="mk-ecard-photo">
          <img src={photo} alt="" loading="lazy" />
          <span className="mk-ecard-price">₹{price}<span> / 60 min</span></span>
        </div>
        <div className="mk-ecard-body">
          <h3 className="mk-ecard-name">
            {name}
            {verified && (
              <span className="mk-verified" title="Identity and employment verified">
                <Icon name="verified" size={18} />
                <span className="mk-sr">Verified</span>
              </span>
            )}
          </h3>
          <p className="mk-ecard-role">{role}{company ? ` at ${company}` : ''}{years ? `, ${years} yrs` : ''}</p>
          {rating != null && <Rating value={rating} count={reviews} />}
          {tags.length > 0 && (
            <div className="mk-ecard-tags">{tags.map((t) => <Tag key={t} tone="outline">{t}</Tag>)}</div>
          )}
          <div className="mk-ecard-foot">
            <span className="mk-ecard-slot">Next free slot<b>{nextSlot || 'No open slots'}</b></span>
            <Button variant="ink" size="sm" onClick={onBook} disabled={!nextSlot}>See times</Button>
          </div>
        </div>
      </article>
    </SpotlightCard>
  )
}
