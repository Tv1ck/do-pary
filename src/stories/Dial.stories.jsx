import { Dial } from '../ui'

export default {
  title: 'UI-kit/Dial',
  component: Dial
}

export const Work = { args: {label:'Робота', value:'25:00', fraction:1} }
export const Pause = { args: {label:'Пауза', value:'15:00', fraction:0.6} }
export const Break = { args: {label:'Перерва', value:'02:30', fraction:0.5} }
export const Summary = { args: {label:'Час роботи', value:'22:00', fraction:0.88} }
