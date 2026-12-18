import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from '@forma-ui/react'
import { catalog } from '../catalog'
const meta = {
  title: 'Forms/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `${catalog.Switch[1]} ${catalog.Switch[3]}` } } },
  args: { label: '변경 알림', defaultChecked: true, disabled: false },
} satisfies Meta<typeof Switch>
export default meta
export const Default: StoryObj<typeof meta> = {}
