import { Button } from '../ui'

export default {
  title: 'UI-kit/Button',
  component: Button
}

export const Default = { args: { children: 'Почати' } }
export const Hover = { args: { ...Default.args, className: 'btn demo-hover' } }
export const Active = { args: { ...Default.args, className: 'btn demo-active' } }
export const Disabled = { args: { ...Default.args, disabled: true } }
export const Focus = { ...Default, play: ({ canvasElement }) => canvasElement.querySelector('button').focus() }
export const Secondary = { render: () => <div style={{display:'grid',gap:16}}>
  <Button secondary>Змінити</Button>
  <Button secondary className="btn secondary demo-hover">Наведення</Button>
  <Button secondary className="btn secondary demo-active">Натискання</Button>
  <Button secondary disabled>Змінити</Button>
  <Button secondary aria-pressed={true}>Виконано</Button>
</div> }

export const States = {
  parameters: { layout: 'padded' },
  render: () => <div className="button-states">
    <span>Звичайний стан</span><Button>Почати</Button>
    <span>Наведення</span><Button className="btn demo-hover">Почати</Button>
    <span>Натискання</span><Button className="btn demo-active">Почати</Button>
    <span>Недоступна дія</span><Button disabled>Почати</Button>
  </div>
}
