import { BookingSteps, Button, CallTile, ExpertCard, ExpertOrbit, Field, KeywordReport, Logo, NavBar, PhotoDrift, Rating, SlotPicker, Stat, StatusChip, Tag } from '../components/mockova'
import { experts, navLinks, orbitExperts, photos as P, slotDays } from '../data/sample.js'

const COLORS = ['canvas', 'paper', 'ink', 'ink-muted', 'line', 'line-strong', 'forest', 'forest-soft', 'lime', 'ember', 'success', 'warning', 'danger', 'info']

function Block({ title, children, forest = false }) {
  return (
    <section data-theme={forest ? 'forest' : undefined} className="rounded-[24px] border border-line p-8">
      <h2 className="mb-6 font-display text-[22px] leading-7 font-semibold text-ink">{title}</h2>
      {children}
    </section>
  )
}

export default function DesignSystem() {
  return (
    <main className="mx-auto max-w-[1120px] px-6 py-10 grid gap-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <Logo />
        <a href="#/" className="text-sm text-ink underline underline-offset-4">Back to the site</a>
      </header>
      <h1 className="font-display text-[56px] leading-[60px] font-semibold tracking-tight text-ink">Mockova design system</h1>

      <Block title="Color tokens">
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {COLORS.map((c) => (
            <div key={c} className="grid gap-2">
              <span className="h-14 rounded-[14px] border border-line" style={{ background: `var(--${c})` }} />
              <span className="text-[13px] text-ink-muted">{c}</span>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Buttons, tags and status">
        <div className="flex flex-wrap gap-3 items-center">
          <Button variant="lime" magnetic>Request this slot</Button>
          <Button variant="ink">See times</Button>
          <Button variant="ghost">Cancel request</Button>
          <Button variant="live">Join interview</Button>
          <Button variant="danger">Cancel booking</Button>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Tag>SDE</Tag><Tag tone="outline">System design</Tag><Tag tone="lime">New</Tag><Tag tone="forest" icon="verified">Verified at work</Tag><Tag tone="ember">Missing keyword</Tag>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {['pending', 'approved', 'confirmed', 'live', 'feedback', 'completed', 'expired', 'cancelled', 'refunded'].map((s) => <StatusChip key={s} status={s} />)}
        </div>
        <div className="mt-5 flex flex-wrap gap-8 items-end">
          <Rating value={4.7} count={42} />
          <Stat to={1240} label="interviews done" />
        </div>
      </Block>

      <Block title="Navigation">
        <NavBar links={navLinks}><Button variant="lime" size="sm">Sign up</Button></NavBar>
      </Block>

      <Block title="Expert cards (React Bits SpotlightCard)">
        <div className="flex flex-wrap gap-6">{experts.map((e) => <ExpertCard key={e.name} {...e} />)}</div>
      </Block>

      <Block title="Booking">
        <div className="grid gap-10 md:grid-cols-[420px_1fr]">
          <SlotPicker days={slotDays} note="Times are in IST." />
          <BookingSteps current={2} />
        </div>
      </Block>

      <Block title="Live call">
        <div className="max-w-[640px]"><CallTile photo={P.meera} selfPhoto={P.kabir} name="Meera Iyer" role="Data analyst" recording startAt={754} /></div>
      </Block>

      <Block title="Resume report">
        <KeywordReport score={68} role="SDE intern" missing={['REST APIs', 'Unit testing', 'Git']} present={['Java', 'React']} tip="Name the API you built." credits="1 of 2 checks left this month" />
      </Block>

      <Block title="Form fields">
        <div className="grid gap-5 md:grid-cols-2 max-w-[720px]">
          <Field label="Target role" placeholder="Software engineer" hint="Used to match you with experts." />
          <Field label="Work email" defaultValue="arjun@gmail.com" error="Use your company email. Personal addresses like gmail.com can't verify where you work." />
        </div>
      </Block>

      <Block title="Ambient motion" forest>
        <div className="grid gap-10 md:grid-cols-2 items-center">
          <ExpertOrbit size={360} experts={orbitExperts} />
          <PhotoDrift height={360} columns={[[P.study, P.rosa], [P.arjun, P.library], [P.talk, P.kabir]]} />
        </div>
      </Block>
    </main>
  )
}
