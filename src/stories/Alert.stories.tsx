import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from '@forma-ui/react'
import { catalog } from '../catalog'
const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `${catalog.Alert[1]} ${catalog.Alert[3]}` } } },
  args: { tone: 'info', children: '기존 예약 정보를 불러왔습니다.' },
} satisfies Meta<typeof Alert>
export default meta
export const Default: StoryObj<typeof meta> = {}
export const ErrorState = { args: { tone: 'negative', children: '조회에 실패했습니다. 다시 시도하세요.' } }
