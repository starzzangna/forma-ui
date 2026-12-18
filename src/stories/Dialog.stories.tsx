import type { Meta } from '@storybook/react-vite'
import { Dialog } from '@forma-ui/react'
import { catalog, Demo } from '../catalog'
const meta = {
  title: 'Overlay/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `${catalog.Dialog[1]} ${catalog.Dialog[3]}` } } },
  render: () => <Demo name="Dialog" />,
} satisfies Meta<typeof Dialog>
export default meta
export const Default = {}
