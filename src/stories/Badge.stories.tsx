import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@forma-ui/react'
import { catalog } from '../catalog'
const meta = {
  title: 'Feedback/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `${catalog.Badge[1]} ${catalog.Badge[3]}` } } },
  args: { tone: 'positive', children: '예약 완료' },
} satisfies Meta<typeof Badge>
export default meta
export const Default: StoryObj<typeof meta> = {}
