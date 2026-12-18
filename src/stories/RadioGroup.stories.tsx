import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroup } from '@forma-ui/react'
import { catalog } from '../catalog'
const meta = {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `${catalog.RadioGroup[1]} ${catalog.RadioGroup[3]}` } } },
  args: {
    label: '형식',
    options: [
      { label: 'PNG', value: 'png' },
      { label: 'SVG', value: 'svg' },
    ],
    defaultValue: 'png',
  },
} satisfies Meta<typeof RadioGroup>
export default meta
export const Default: StoryObj<typeof meta> = {}
