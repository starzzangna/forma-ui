import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from '@forma-ui/react'
import { catalog } from '../catalog'
const meta = {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `${catalog.Skeleton[1]} ${catalog.Skeleton[3]}` } } },
  args: { label: '객실 목록을 불러오는 중' },
} satisfies Meta<typeof Skeleton>
export default meta
export const Default: StoryObj<typeof meta> = {}
