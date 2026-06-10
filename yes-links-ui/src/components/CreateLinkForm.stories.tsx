import type { Meta, StoryObj } from '@storybook/react'
import { userEvent, within, expect } from '@storybook/test'
import { CreateLinkForm } from './CreateLinkForm'

const meta: Meta<typeof CreateLinkForm> = {
  title: 'Links/CreateLinkForm',
  component: CreateLinkForm,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CreateLinkForm>

export const Default: Story = {
  args: {
    onSubmit: async () => { await new Promise(res => setTimeout(res, 1500)) },
    isSubmitting: false,
  },
}

export const Submitting: Story = {
  args: {
    onSubmit: async () => {},
    isSubmitting: true,
  },
}

export const ValidationErrors: Story = {
  args: {
    onSubmit: async () => {},
    isSubmitting: false,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement)
    const urlInput = canvas.getByLabelText(/url de destino/i)
    await userEvent.type(urlInput, 'not-a-url')
    await userEvent.click(canvas.getByRole('button', { name: /crear enlace/i }))
    const errorMsg = await canvas.findByText(/formato de url inválido/i)
    await expect(errorMsg).toBeInTheDocument()
  },
}

export const TagInteraction: Story = {
  args: {
    onSubmit: async () => {},
    isSubmitting: false,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement)
    const tagInput = canvas.getByRole('textbox', { name: /etiquetas|añadir/i })
    await userEvent.type(tagInput, 'promo')
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByText('promo')).toBeInTheDocument()
  },
}
