import { Steps } from '../ui'

export default {
  title: 'UI-kit/Steps',
  component: Steps
}

export const Task = { args: {current:0, onGo: () => {}} }
export const Schedule = { args: {...Task.args, current:1} }
export const Plan = { args: {...Task.args, current:2} }
export const Timer = { args: {...Task.args, current:3} }
export const Summary = { args: {...Task.args, current:4} }
