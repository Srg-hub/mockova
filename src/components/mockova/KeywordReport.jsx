import { useEffect, useState } from 'react'
import CountUp from '../reactbits/CountUp.jsx'
import Button from './Button.jsx'
import Icon from './Icon.jsx'

const Pen = () => (
  <svg className="mk-pen" viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">
    <path d="M1 4 C 20 1, 40 6, 60 3 S 90 2, 99 4" fill="none" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
  </svg>
)

/** AI resume match report: exact missing keywords get a red-pen underline (BR-RSM). */
export default function KeywordReport({ score = 0, role = 'this role', missing = [], present = [], tip, credits, onRunAgain }) {
  const [run, setRun] = useState(0)
  const [shown, setShown] = useState(0)
  useEffect(() => {
    setShown(0)
    const t = setTimeout(() => setShown(score), 80)
    return () => clearTimeout(t)
  }, [run, score])
  const R = 64
  const C = 2 * Math.PI * R
  return (
    <section className="mk-report" key={run} aria-label="Resume match report">
      <div className="mk-ring">
        <svg width="148" height="148" viewBox="0 0 148 148" aria-hidden="true">
          <circle className="mk-ring-track" cx="74" cy="74" r={R} fill="none" strokeWidth="12" />
          <circle className="mk-ring-bar" cx="74" cy="74" r={R} fill="none" strokeWidth="12" strokeDasharray={C} strokeDashoffset={C * (1 - shown / 100)} />
        </svg>
        <div className="mk-ring-num">
          <b><CountUp to={score} duration={1.4} trigger="load" />%</b>
          <span>match for {role}</span>
        </div>
      </div>
      <div>
        <div className="mk-report-group">
          <h4>Missing from your resume ({missing.length})</h4>
          <div className="mk-kw-list">
            {missing.map((k, i) => (
              <span key={k} className="mk-kw mk-kw-missing" style={{ animationDelay: `${300 + i * 110}ms` }}>
                {k}<span style={{ display: 'contents' }}><Pen /></span>
              </span>
            ))}
          </div>
        </div>
        <div className="mk-report-group">
          <h4>Already there ({present.length})</h4>
          <div className="mk-kw-list">
            {present.map((k, i) => (
              <span key={k} className="mk-kw mk-kw-present" style={{ animationDelay: `${300 + (missing.length + i) * 80}ms` }}>
                <Icon name="check" size={14} />{k}
              </span>
            ))}
          </div>
        </div>
        {tip && <p className="mk-report-tip"><b>Fix first: </b>{tip}</p>}
      </div>
      <div className="mk-report-foot">
        <span>{credits}</span>
        <Button variant="ghost" size="sm" onClick={() => { setRun(run + 1); onRunAgain?.() }}>Run again</Button>
      </div>
    </section>
  )
}
