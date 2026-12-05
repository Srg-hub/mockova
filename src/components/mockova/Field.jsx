import { useId } from 'react'
import Icon from './Icon.jsx'

export default function Field({ label, hint, error, multiline = false, id, ...inputProps }) {
  const auto = useId()
  const fid = id || auto
  const hintId = `${fid}-hint`
  const errId = `${fid}-err`
  const describedBy = [hint && !error ? hintId : null, error ? errId : null].filter(Boolean).join(' ') || undefined
  const Control = multiline ? 'textarea' : 'input'
  return (
    <div className="mk-field" data-invalid={!!error}>
      <label htmlFor={fid}>{label}</label>
      <div className="mk-field-box">
        <Control id={fid} aria-invalid={!!error} aria-describedby={describedBy} {...inputProps} />
      </div>
      {error ? (
        <span className="mk-field-error" id={errId}><Icon name="alert" size={15} />{error}</span>
      ) : hint ? (
        <span className="mk-field-hint" id={hintId}>{hint}</span>
      ) : null}
    </div>
  )
}
