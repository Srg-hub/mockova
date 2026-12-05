import CountUp from '../reactbits/CountUp.jsx'

/** A number that counts up once when it scrolls into view (React Bits CountUp), with a label under it. */
export default function Stat({ to, from = 0, prefix = '', suffix = '', label, duration = 1.6 }) {
  return (
    <div className="mk-stat">
      <span className="mk-stat-num">
        <CountUp to={to} from={from} prefix={prefix} suffix={suffix} duration={duration} separator="," />
      </span>
      <span className="mk-stat-label">{label}</span>
    </div>
  )
}
