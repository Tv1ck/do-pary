import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, ArrowLeft, Play, Pause, Check, Clock3, Timer, RotateCcw } from 'lucide-react'
import { Button, Card, Field, Steps, Schedule, Dial, Notice } from './ui'
import { bells, clock, duration, makePlan, timerState } from './plan'
import campus from './campus.svg'
import './style.css'

function lastTask() {
  try {
    return JSON.parse(localStorage.getItem('do-pary.last'))
  } catch {
    return null
  }
}

function App() {
  const [now, setNow] = useState(Date.now)
  const [step, setStep] = useState(0)
  const [task, setTask] = useState('')
  const [time, setTime] = useState(() => bells.find(([start]) => start > clock(Date.now()))?.[0] ?? '')
  const [travel, setTravel] = useState('5')
  const [error, setError] = useState('')
  const [plan, setPlan] = useState(null)
  const [pause, setPause] = useState(null)
  const [pausedMs, setPausedMs] = useState(0)
  const [worked, setWorked] = useState(0)
  const [later, setLater] = useState(false)
  const [note, setNote] = useState('')
  const [last, setLast] = useState(lastTask)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(interval)
  }, [])

  const timer = step === 3 ? timerState(plan, now, pause, pausedMs) : null
  useEffect(() => {
    if (timer?.done) {
      setWorked(timer.worked)
      setStep(4)
    }
  }, [timer?.done, timer?.worked])

  function go(index) {
    setError('')
    setStep(index)
    setSaved(false)
  }

  function next() {
    if (!task.trim()) return setError('Введіть назву завдання')
    setTask(task.trim())
    go(1)
  }

  function calculate(start) {
    const current = Date.now()
    const result = makePlan(current, time, travel)
    if (result.error) {
      go(1)
      setError(result)
      return
    }
    setPlan(result)
    setNow(current)
    setPause(null)
    setPausedMs(0)
    go(start ? 3 : 2)
  }

  function togglePause() {
    const current = Date.now()
    setNow(current)
    if (pause === null) setPause(current)
    else {
      setPausedMs(pausedMs + current - pause)
      setPause(null)
    }
  }

  function save() {
    const entry = { task, note: note.trim(), later, worked }
    try {
      localStorage.setItem('do-pary.last', JSON.stringify(entry))
    } catch {
      setError('Браузер не дозволяє зберегти запис. Дозвольте локальне сховище.')
      return
    }
    setLast(entry)
    setTask('')
    setNote('')
    setLater(false)
    go(0)
    setSaved(true)
  }

  function submit(event) {
    event.preventDefault()
    if (step === 0) next()
    if (step === 1) calculate(false)
    if (step === 2) calculate(true)
    if (step === 4) save()
  }

  let cursor = plan?.start
  const day = new Date(now).toLocaleDateString('uk-UA', {weekday:'long', day:'numeric', month:'long'})
  return <main>
    <header>
      <div className="brand"><Timer size={31} strokeWidth={2.5}/>До пари</div>
      <div className="date">{day}<b><Clock3 size={18}/>{clock(now)}</b></div>
    </header>
    <Steps current={step} onGo={go}/>
    <article>
      <aside>
        {step < 3 ? <>
          <h2>{['Час між парами', 'Коли наступна пара?', 'План готовий'][step]}</h2>
          <p>{step === 0 ? 'Обери одну справу на перерву. Таймер підкаже, коли вирушати на заняття.' :
            step === 1 ? 'Обери пару з розкладу внизу або введи свій час.' : 'Вийти о ' + clock(plan.exit) + ' · Пара о ' + time}</p>
          <img src={campus} alt=""/>
        </> : <>
          <Dial label={step === 4 ? 'Час роботи' : pause ? 'Пауза' : timer.name}
            value={duration(step === 4 ? worked : timer.remaining)}
            fraction={step === 4 ? worked / plan.work : timer.remaining / timer.total}/>
          <h2>Вийти о {clock(plan.exit)}</h2>
          <p>Пара о {time} · На дорогу {travel} хв</p>
        </>}
      </aside>
      <form onSubmit={submit} noValidate>
        {step === 0 && <Card title="Що хочеш встигнути?">
          {saved && <Notice>Результат збережено</Notice>}
          <Field label="Назва завдання" placeholder="Наприклад, підготувати два слайди"
            maxLength={90} value={task} error={error} onChange={e => {
              setTask(e.target.value)
              setError('')
              setSaved(false)
              setNote('')
            }}/>
          <Button type="submit">Далі <ArrowRight/></Button>
          {last && <div className="recent">
            <small>{last.later ? 'Незавершене завдання' : 'Виконано'} · {duration(last.worked)}</small>
            <h3>{last.task}</h3>
            {last.note && <p>{last.note}</p>}
            {last.later && <Button secondary onClick={() => {
              setTask(last.task)
              setNote(last.note)
              go(1)
            }}><RotateCcw/>Продовжити попереднє</Button>}
          </div>}
        </Card>}
        {step === 1 && <Card title="Розклад">
          <p>{task}</p>
          <div className="pair">
            <Field type="time" label="Початок пари" value={time}
              error={error.field !== 'travel' && error.error}
              onChange={e => { setTime(e.target.value); setError('') }}/>
            <Field type="number" min="0" label="На дорогу, хв" value={travel}
              error={error.field === 'travel' && error.error}
              onChange={e => { setTravel(e.target.value); setError('') }}/>
          </div>
          <Button type="submit">Розрахувати <ArrowRight/></Button>
          <Button secondary onClick={() => go(0)}><ArrowLeft/>Назад</Button>
        </Card>}
        {step === 2 && <Card title="План роботи">
          <p>{task}</p>
          <h3>На завдання · {duration(plan.work)} (хв:с)</h3>
          <ol>{plan.blocks.map((block, i) => {
            const start = cursor
            cursor += block.seconds * 1000
            return <li key={i}><span>{clock(start)} - {clock(cursor)}</span>{block.name} · {duration(block.seconds)}</li>
          })}</ol>
          <small>Під час запуску час буде перераховано.</small>
          <Button type="submit"><Play/>Почати</Button>
          <Button secondary onClick={() => go(1)}>Змінити</Button>
          <button className="cancel" type="button" onClick={() => { setTask(''); setNote(''); go(0) }}>Скасувати</button>
        </Card>}
        {step === 3 && <Card title={task}>
          <p>{pause ? 'Час виходу залишається тим самим.' : timer.name === 'Перерва'
            ? 'Відпочинь. Робота продовжиться автоматично.' : note || 'Пауза зупиняє відлік роботи. Час виходу не зміниться.'}</p>
          <Button onClick={togglePause}>{pause ? <><Play/>Продовжити</> : <><Pause/>Пауза</>}</Button>
          <Button secondary onClick={() => {
            setWorked(timerState(plan, Date.now(), pause, pausedMs).worked)
            go(4)
          }}>Завершити</Button>
        </Card>}
        {step === 4 && <Card title="Підсумок">
          <h3>{task}</h3>
          {now >= plan.exit && <Notice warning>Час виходити</Notice>}
          <div className="choices">
            <Button secondary aria-pressed={!later} onClick={() => setLater(false)}>Виконано</Button>
            <Button secondary aria-pressed={later} onClick={() => setLater(true)}>Продовжити пізніше</Button>
          </div>
          <Field label="Нотатка" placeholder="На чому зупинилися?" maxLength={160}
            value={note} onChange={e => setNote(e.target.value)}/>
          {error && <Notice warning>{error}</Notice>}
          <Button type="submit"><Check/>Зберегти</Button>
        </Card>}
      </form>
    </article>
    {step < 2 && <Schedule time={time} onSelect={value => {setTime(value); setError('')}}/>}
  </main>
}

createRoot(document.getElementById('root')).render(<App/>)
