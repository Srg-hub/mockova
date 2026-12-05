import { useRef } from 'react'
import { BookingSteps, Button, ExpertCard, ExpertOrbit, FeedbackBubbles, HeroHeadline, RoleMarquee, KeywordReport, Logo, NavBar, PhotoDrift, SlotPicker, Stat, Tag } from '../components/mockova'
import { experts, navLinks, orbitExperts, photos as P, slotDays } from '../data/sample.js'
import { useMediaQuery } from '../hooks.js'

export default function Landing() {
  const narrow = useMediaQuery('(max-width: 820px)')
  const heroRef = useRef(null)
  // A soft lime glow follows the cursor across the hero.
  const onHeroMove = (e) => {
    const el = heroRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--gx', `${e.clientX - r.left}px`)
    el.style.setProperty('--gy', `${e.clientY - r.top}px`)
  }
  return (
    <main>
      {/* Hero: copy left, orbit right */}
      <section className="mk-hero" ref={heroRef} onPointerMove={onHeroMove}>
        <div className="mk-hero-glow" aria-hidden="true" />
        <div className="flex justify-center">
          <NavBar links={navLinks}>
            <Button variant="ghost" size="sm">Log in</Button>
            <Button variant="lime" size="sm">Sign up</Button>
          </NavBar>
        </div>
        <div className="mk-hero-grid">
          <div>
            <Tag tone="forest">Real experts, not AI</Tag>
            <HeroHeadline />
            <p className="mk-hero-lead">
              One hour, live, with someone who actually hires. Honest feedback, not a bot.
            </p>
            <div className="mk-hero-ctas">
              <Button variant="lime" size="lg" magnetic>Find my expert</Button>
              <Button variant="ghost" size="lg" href="#resume">Check my resume first</Button>
            </div>
            <div className="mk-hero-stats">
              <Stat to={60} label="minutes, one to one" />
              <Stat to={50} prefix="₹" suffix="+" label="per interview, set by the expert" />
            </div>
          </div>
          <div className="mk-orbit-wrap">
            <ExpertOrbit
              size={narrow ? 320 : 460}
              experts={orbitExperts}
              chips={narrow ? [] : [
                { text: '4 experts live now', live: true, style: { top: 30, right: -10 } },
                { text: 'Verified at work', icon: 'verified', style: { bottom: 50, left: -20 } },
              ]}
            />
            <FeedbackBubbles />
          </div>
        </div>
      </section>

      <RoleMarquee />

      {/* Forest band: verification + photo mosaic */}
      <section className="mk-band" data-theme="forest" id="experts">
        <div className="mx-auto w-full max-w-[520px]">
          <h2>They have sat on the other side of the table.</h2>
          <p>
            Every expert is checked twice: Aadhaar through DigiLocker for who they are, and a code to their company
            email for where they work. You see the badge before you book.
          </p>
          <Button variant="lime" magnetic>Meet the experts</Button>
        </div>
        <PhotoDrift height={narrow ? 320 : 440} columns={[[P.study, P.rosa, P.talk], [P.arjun, P.library, P.meera], [P.talk, P.kabir, P.study]]} />
      </section>

      {/* Pick an expert and a time */}
      <section className="px-6 py-20 md:py-24" id="how">
        <div className="mx-auto max-w-[1040px]">
          <h2 className="font-display text-[40px] leading-[44px] font-semibold tracking-tight text-ink max-w-[18ch]">
            Pick the person, then the hour.
          </h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-7 text-ink-muted">
            You see every expert who matches your role. The first request for a slot holds it while the expert
            decides, and they answer at least 24 hours before.
          </p>
          <div className="mt-10 flex flex-wrap gap-6">
            {experts.map((e) => <ExpertCard key={e.name} {...e} />)}
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-[minmax(0,420px)_1fr] items-start">
            <SlotPicker days={slotDays} defaultDay={0} note="Times are in IST. Slots under 24 hours away can't be requested." />
            <div>
              <h3 className="font-display text-[30px] leading-9 font-semibold text-ink">What happens after you request</h3>
              <p className="mt-2 mb-6 max-w-[46ch] text-ink-muted">
                Pay by 12 hours before the slot to keep it. If the expert cancels or doesn't show up, you get every rupee back.
              </p>
              <BookingSteps current={1} />
            </div>
          </div>
        </div>
      </section>

      {/* Resume check */}
      <section className="px-6 pb-24" id="resume">
        <div className="mx-auto max-w-[1040px] grid gap-10 md:grid-cols-[1fr_1.4fr] items-center">
          <div>
            <h2 className="font-display text-[40px] leading-[44px] font-semibold tracking-tight text-ink">
              See the exact words your resume is missing.
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg leading-7 text-ink-muted">
              Paste the job description and get a keyword-by-keyword report with what to fix first. Two checks every 30 days.
            </p>
          </div>
          <KeywordReport
            score={68}
            role="SDE intern"
            missing={['REST APIs', 'Unit testing', 'Git', 'SQL joins']}
            present={['Java', 'Data structures', 'React', 'Problem solving']}
            tip="Add one project line that names the REST API you built and how you tested it."
            credits="1 of 2 checks left this month"
          />
        </div>
      </section>

      <footer data-theme="forest" className="px-6 py-12">
        <div className="mx-auto max-w-[1040px] flex flex-wrap items-center justify-between gap-6">
          <Logo inverse />
          <p className="text-sm text-ink-muted">A real person, live, for one hour.</p>
          <a className="text-sm text-ink underline underline-offset-4" href="#/design">Design system</a>
        </div>
      </footer>
    </main>
  )
}
