import { Schedule } from '../ui'

export default {
  title: 'UI-kit/Schedule',
  component: Schedule
}

export const Today = { args: {time:'', onSelect: () => {}} }
export const Selected = { args: {...Today.args, time:'12:00'} }
