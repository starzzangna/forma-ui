import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@forma-ui/react'
import { catalog } from '../catalog'
const meta = {
  title: 'Actions/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `${catalog.Button[1]} ${catalog.Button[3]}` } } },
  args: { children: '저장하기', variant: 'primary', loading: false, disabled: false },
} satisfies Meta<typeof Button>
export default meta
export const Default: StoryObj<typeof meta> = {}
export const Loading = { args: { children: '저장 중', loading: true } }
export const Disabled = { args: { disabled: true } }
