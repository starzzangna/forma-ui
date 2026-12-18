import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from '@forma-ui/react'
import { catalog } from '../catalog'
const meta = {
  title: 'Forms/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `${catalog.Select[1]} ${catalog.Select[3]}` } } },
  args: {
    label: '객실',
    disabled: false,
    children: [<option key="a">더블</option>, <option key="b">트윈</option>],
  },
} satisfies Meta<typeof Select>
export default meta
export const Default: StoryObj<typeof meta> = {}
export const Invalid = { args: { error: '객실을 다시 선택하세요.' } }
