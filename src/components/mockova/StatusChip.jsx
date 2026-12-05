import Icon from './Icon.jsx'

// Booking states from user-workflows.md. Status is always a word plus an icon, never color alone.
const STATUS = {
  pending: { label: 'Waiting for expert', tone: 'var(--warning)', icon: 'hourglass' },
  approved: { label: 'Approved, pay to confirm', tone: 'var(--info)', icon: 'check' },
  confirmed: { label: 'Confirmed', tone: 'var(--success)', icon: 'check' },
  live: { label: 'Live now', live: true },
  feedback: { label: 'Awaiting feedback', tone: 'var(--info)', icon: 'note' },
  completed: { label: 'Completed', tone: 'var(--success)', icon: 'verified' },
  expired: { label: 'Expired', tone: 'var(--ink-muted)', icon: 'clock' },
  cancelled: { label: 'Cancelled', tone: 'var(--danger)', icon: 'x' },
  refunded: { label: 'Refund on its way', tone: 'var(--info)', icon: 'refund' },
}

export default function StatusChip({ status = 'pending', children }) {
  const s = STATUS[status] ?? STATUS.pending
  const label = children ?? s.label
  if (s.live) {
    return (
      <span className="mk-status mk-status-live">
        <span className="mk-dot" aria-hidden="true" />
        {label}
      </span>
    )
  }
  return (
    <span className="mk-status" style={{ '--tone': s.tone }}>
      <Icon name={s.icon} size={15} />
      {label}
    </span>
  )
}
