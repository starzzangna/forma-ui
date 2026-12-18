import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs } from '@forma-ui/react'
import { catalog } from '../catalog'
const meta = {
  title: 'Navigation/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `${catalog.Tabs[1]} ${catalog.Tabs[3]}` } } },
  args: {
    label: '객실 정보',
    items: [
      { label: '객실', value: 'room', panel: '스탠다드 더블' },
      { label: '시설', value: 'more', panel: '이용 불가', disabled: true },
      { label: '후기', value: 'reviews', panel: '42개 후기' },
    ],
  },
} satisfies Meta<typeof Tabs>
export default meta
export const Default: StoryObj<typeof meta> = {}
