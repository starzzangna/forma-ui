import type { Meta } from '@storybook/react-vite'
import { Toast } from '@forma-ui/react'
import { catalog, Demo } from '../catalog'
const meta = {
  title: 'Feedback/Toast',
  component: Toast,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `${catalog.Toast[1]} ${catalog.Toast[3]}` } } },
  render: () => <Demo name="Toast" />,
} satisfies Meta<typeof Toast>
export default meta
export const Default = {}
