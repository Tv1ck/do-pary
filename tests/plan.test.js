import test from 'node:test'
import assert from 'node:assert/strict'
import { makePlan, timerState, lessonToday, bells } from '../src/plan.js'

const at = time => lessonToday(new Date(), time)
const plan = makePlan(at('11:30'), '12:00', 5)

test('Час роботи на кожній із шести перерв', () => {
  for (let i = 0; i < 6; i++) {
    const result = makePlan(at(bells[i][1]), bells[i+1][0], 5)
    assert.equal(result.work, (i === 1 ? 25 : 15) * 60)
  }
})
test('Запізнення, мінімальний відрізок і помилки вводу', () => {
  assert.equal(makePlan(at('11:40'), '12:00', 5).work, 900)
  assert.equal(makePlan(at('11:50'), '12:00', 5).work, 300)
  assert.ok(makePlan(at('11:51'), '12:00', 5).error)
  for (const road of [-1, 2.5, '']) assert.ok(makePlan(at('11:30'), '12:00', road).error)
  assert.ok(makePlan(at('11:30'), '11:20', 0).error)
})
test('Пауза з 11:40 до 11:43, вихід об 11:55', () => {
  assert.equal(timerState(plan, at('11:43'), null, 180000).remaining, 720)
  assert.equal(timerState(plan, at('11:55'), null, 180000).worked, 1320)
  assert.equal(timerState(plan, at('11:55'), at('11:40'), 0).worked, 600)
  assert.ok(timerState(plan, at('11:55'), at('11:40'), 0).done)
})
test('Вільна пара, автоматичний перехід і підсумок', () => {
  const long = makePlan(at('12:50'), '13:40', 5)
  assert.deepEqual(long.blocks.map(b => b.seconds / 60), [25, 5, 15])
  assert.equal(timerState(long, at('13:15'), null, 0).name, 'Перерва')
  assert.equal(timerState(long, at('13:20'), null, 0).name, 'Робота')
  assert.equal(timerState(long, at('13:35'), null, 0).worked, 2400)
})
