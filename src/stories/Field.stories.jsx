import { Field } from '../ui'

export default {
  title: 'UI-kit/Field',
  component: Field
}

export const Empty = { args: { label: 'Назва завдання', placeholder: 'Підготувати два слайди' } }
export const Filled = { args: { ...Empty.args, defaultValue: 'Два слайди' } }
export const Focus = { ...Empty, play: ({ canvasElement }) => canvasElement.querySelector('input').focus() }
export const Error = { args: { ...Empty.args, error: 'Введіть назву завдання' } }
export const Time = { args: { type:'time', label:'Початок пари', defaultValue:'12:00' } }
export const Number = { args: { type:'number', label:'На дорогу, хв', defaultValue:5, min:0 } }
export const Disabled = { args: { ...Filled.args, disabled:true } }
