import { Notice } from '../ui'

export default {
  title: 'UI-kit/Notice',
  component: Notice
}

export const Success = { args: { children:'Результат збережено' } }
export const Warning = { args: { children:'Час виходити', warning:true } }
