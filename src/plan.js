export const bells = [
  ['08:30', '09:50'], ['10:10', '11:30'], ['12:00', '13:20'],
  ['13:40', '15:00'], ['15:20', '16:40'], ['17:00', '18:20'], ['18:40', '20:00']
]

export function clock(time) {
  return new Date(time).toTimeString().slice(0, 5)
}

export function duration(seconds) {
  const minutes = Math.floor(seconds / 60)
  return [minutes, seconds % 60].map(value => String(value).padStart(2, '0')).join(':')
}

export function lessonToday(now, time) {
  const [hours, minutes] = time.split(':').map(Number)
  return new Date(now).setHours(hours, minutes, 0, 0)
}

export function makePlan(now, time, travel) {
  const lesson = lessonToday(now, time)
  if (!time || !Number.isFinite(lesson) || lesson <= now) {
    return { error: 'Вкажіть час наступної пари на сьогодні.' }
  }
  const road = Number(travel)
  if (travel === '' || !Number.isInteger(road) || road < 0) {
    return { error: 'Введіть ціле число хвилин від нуля.', field: 'travel' }
  }
  const exit = lesson - road * 60000
  let left = Math.floor((exit - now) / 1000)
  if (left < 300) {
    return { error: left <= 0 ? 'Час виходити. Перевірте розклад.' : 'До виходу менше 5 хвилин. Перевірте час пари та дорогу.' }
  }
  const blocks = []
  let work = 0
  // Після перерви має лишитися хоча б п’ять хвилин роботи.
  while (left >= 300) {
    const seconds = Math.min(left, 25 * 60)
    blocks.push({ name: 'Робота', seconds })
    work += seconds
    left -= seconds
    if (left < 600) break
    blocks.push({ name: 'Перерва', seconds: 300 })
    left -= 300
  }
  return { blocks, exit, lesson, work, start: now }
}

// Пауза зупиняє відлік етапів, але час виходу залишається фіксованим.
export function timerState(plan, now, pausedAt, pausedMs) {
  const until = Math.min(pausedAt ?? now, now, plan.exit)
  let elapsed = Math.floor((until - plan.start - pausedMs) / 1000)
  let worked = 0
  const available = Math.max(0, Math.ceil((plan.exit - now) / 1000))
  for (const block of plan.blocks) {
    if (block.name === 'Робота') worked += Math.min(elapsed, block.seconds)
    if (elapsed < block.seconds) {
      return {
        name: block.name, worked, done: available === 0,
        remaining: Math.min(block.seconds - elapsed, available),
        total: block.seconds
      }
    }
    elapsed -= block.seconds
  }
  return { done: true, worked, remaining: 0, total: 1 }
}
