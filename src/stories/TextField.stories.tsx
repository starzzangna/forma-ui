import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextField } from '@forma-ui/react'
import { catalog } from '../catalog'
const meta = {
  title: 'Forms/TextField',
  component: TextField,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `${catalog.TextField[1]} ${catalog.TextField[3]}` } } },
  args: {
    label: '예약자 이름',
    hint: '예약 확인에 사용합니다.',
    placeholder: '이름 입력',
    required: true,
    disabled: false,
  },
} satisfies Meta<typeof TextField>
export default meta
export const Default: StoryObj<typeof meta> = {}
export const Invalid = { args: { error: '이름을 입력해 주세요.' } }
export const Disabled = { args: { disabled: true } }
