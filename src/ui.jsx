import { Check, AlertCircle, Clock3, CircleCheck, TriangleAlert } from 'lucide-react'
import { bells } from './plan'

export const steps = ['Завдання', 'Розклад', 'План', 'Таймер', 'Підсумок']

export function Button({ secondary = false, children, ...props }) {
  return <button type="button" className={secondary ? 'btn secondary' : 'btn'} {...props}>{children}</button>
}

export function Field({ label, error, hint, ...props }) {
  return <label className="field">
    {label}
    <input {...props} aria-invalid={!!error} />
    {error ? <span role="alert"><AlertCircle size={17}/>{error}</span> : hint && <small>{hint}</small>}
  </label>
}

export function Card({ title, children }) {
  return <section className="card">
    <h1>{title}</h1>
    {children}
  </section>
}

export function Steps({ current, onGo }) {
  return <nav aria-label="Етапи роботи">
    {steps.map((name, i) => (
      <button key={name} aria-label={name} disabled={i >= current || current >= 3}
        aria-current={i === current ? 'step' : undefined} onClick={() => onGo(i)}>
        <span>{i < current ? <Check size={16}/> : i + 1}</span>{name}
      </button>
    ))}
  </nav>
}

export function Notice({ warning = false, children }) {
  return <p className={warning ? 'notice warn' : 'notice'} role="status">
    {warning ? <TriangleAlert size={18}/> : <CircleCheck size={18}/>}
    {children}
  </p>
}

export function Schedule({ time, onSelect }) {
  return <section className="schedule">
    <h2><Clock3 size={21}/>Розклад дзвінків</h2>
    <div className="lessons">
      {bells.map(([start, end], index) => (
        <button key={start} aria-pressed={time === start} onClick={() => onSelect(start)}>
          <strong>{index + 1} пара</strong>
          <span>{start} - {end}</span>
        </button>
      ))}
    </div>
  </section>
}

export function Dial({ label, value, fraction }) {
  return <div className="dial" style={{'--angle': fraction * 360 + 'deg'}}>
    <div><span>{label}</span><strong>{value}</strong></div>
  </div>
}
