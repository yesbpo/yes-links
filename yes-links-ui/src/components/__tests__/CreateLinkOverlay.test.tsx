import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { CreateLinkOverlay } from '../CreateLinkOverlay'

// @yes/ui is inlined by Vite during test transform — first-run compile adds latency
const T = 30_000

const defaultProps = {
  isOpen: true,
  onClose: vi.fn(),
  onSubmit: vi.fn(),
}

describe('CreateLinkOverlay', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renderiza sin errores cuando está abierto', () => {
    render(<CreateLinkOverlay {...defaultProps} />)
    expect(document.body).toBeTruthy()
  }, T)

  it('muestra el título del modal', () => {
    render(<CreateLinkOverlay {...defaultProps} />)
    expect(screen.getByText(/crear enlace nuevo/i)).toBeInTheDocument()
  }, T)

  it('tiene un campo de URL de destino', () => {
    render(<CreateLinkOverlay {...defaultProps} />)
    // The Input component renders a label and input — find by label
    expect(screen.getByLabelText(/url de destino/i)).toBeInTheDocument()
  }, T)

  it('tiene un botón de guardar / crear', () => {
    render(<CreateLinkOverlay {...defaultProps} />)
    const submitBtn = screen.getByRole('button', { name: /crear enlace/i })
    expect(submitBtn).toBeInTheDocument()
  }, T)

  it('llama onClose cuando se hace clic en cancelar', async () => {
    const onClose = vi.fn()
    render(<CreateLinkOverlay {...defaultProps} onClose={onClose} />)
    const cancelBtn = screen.getByRole('button', { name: /cancelar/i })
    fireEvent.click(cancelBtn)
    expect(onClose).toHaveBeenCalledTimes(1)
  }, T)

  it('llama onSubmit con los datos del formulario al guardar', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    const onClose = vi.fn()
    render(
      <CreateLinkOverlay isOpen onClose={onClose} onSubmit={onSubmit} />
    )

    const urlInput = screen.getByLabelText(/url de destino/i)
    await user.clear(urlInput)
    await user.type(urlInput, 'https://ejemplo.com/test')

    const submitBtn = screen.getByRole('button', { name: /crear enlace/i })
    await user.click(submitBtn)

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1)
    })
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ target_url: expect.stringContaining('ejemplo.com') })
    )
  }, T)

  it('no renderiza nada cuando isOpen es false', () => {
    render(
      <CreateLinkOverlay isOpen={false} onClose={vi.fn()} />
    )
    // Modal is closed — title should not be in document
    expect(screen.queryByText(/crear enlace nuevo/i)).toBeNull()
  }, T)

  it('usa el componente Modal de @yes/ui — renderiza role="dialog"', () => {
    render(<CreateLinkOverlay {...defaultProps} />)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  }, T)

  it('gestiona las etiquetas como array (TagInput) — agrega etiquetas con Enter', async () => {
    const user = userEvent.setup()
    render(<CreateLinkOverlay {...defaultProps} />)
    // TagInput renders an input that accepts tags one by one
    // Find by placeholder from TagInput component
    const tagInput = screen.getByPlaceholderText(/añadir etiqueta/i)
    expect(tagInput).toBeInTheDocument()
    await user.type(tagInput, 'marketing{Enter}')
    // After adding, the tag chip should appear
    expect(screen.getByText('marketing')).toBeInTheDocument()
  }, T)
})
