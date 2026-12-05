import BlurText from '../reactbits/BlurText.jsx'
import RotatingText from '../reactbits/RotatingText.jsx'

/**
 * The one entrance on the page. "Ace your" blurs in letter by letter (React Bits BlurText),
 * the goal word flips every 2.2s in a lime block (React Bits RotatingText), and a hand-drawn
 * lime stroke writes itself under "interview."
 */
export default function HeroHeadline({ goals = ['placement', 'internship', 'first job', 'dream job'], className = '' }) {
  const letters = { animateBy: 'letters', delay: 35, stepDuration: 0.35, blur: 10, distance: 24, trigger: 'load', direction: 'bottom' }
  return (
    <div role="heading" aria-level={1} className={`mk-hero-title ${className}`} aria-label={`Ace your ${goals[0]} interview.`}>
      <span className="mk-hero-line" aria-hidden="true">
        <BlurText text="Ace your" className="contents" {...letters} />
      </span>
      <span className="mk-hero-line" aria-hidden="true">
        <RotatingText
          texts={goals}
          rotationInterval={2400}
          animatePresenceMode="popLayout"
          highlight
          highlightColor="#d4f06a"
          splitBy="characters"
          staggerDuration={0.02}
          effect="slide"
          mainClassName="mk-hero-rot"
        />
      </span>
      <span className="mk-hero-line2" aria-hidden="true">
        <span className="mk-scribble-word">
          <BlurText text="interview." className="contents" {...letters} delay={45} />
          <svg className="mk-scribble" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 16 C 60 6, 120 22, 180 12 S 270 8, 296 14" />
          </svg>
        </span>
      </span>
    </div>
  )
}
