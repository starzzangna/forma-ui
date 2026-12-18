import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '@forma-ui/react'
import { catalog } from '../catalog'
const meta = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `${catalog.Checkbox[1]} ${catalog.Checkbox[3]}` } } },
  args: { label: '조식 포함', disabled: false, defaultChecked: true },
} satisfies Meta<typeof Checkbox>
export default meta
export const Default: StoryObj<typeof meta> = {}
