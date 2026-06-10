import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { CreateLinkForm } from './CreateLinkForm'
import * as YesUI from '@yesbpo/ui'

describe('CreateLinkForm (Validation & Resilience)', () => {
  it('should show an actionable error for an invalid URL', async () => {
    render(<CreateLinkForm onSubmit={vi.fn()} isSubmitting={false} />)
    
    const input = screen.getByLabelText(/url de destino/i)
    fireEvent.change(input, { target: { value: 'not-a-url' } })
    fireEvent.click(screen.getByRole('button', { name: /crear enlace/i }))

    expect(await screen.findByText(/formato de url inválido/i)).toBeDefined()
  })

  it('should call onSubmit with valid data', async () => {
    const onSubmit = vi.fn().mockResolvedValue({})
    render(<CreateLinkForm onSubmit={onSubmit} isSubmitting={false} />)
    
    fireEvent.change(screen.getByLabelText(/url de destino/i), { target: { value: 'https://yes.engineering' } })
    fireEvent.change(screen.getByLabelText(/campaña/i), { target: { value: 'spring-2026' } })
    fireEvent.click(screen.getByRole('button', { name: /crear enlace/i }))

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        target_url: 'https://yes.engineering',
        campaign: 'spring-2026',
        tags: []
      })
    })
  })

  it('should disable the button and show loading state while submitting', () => {
    render(<CreateLinkForm onSubmit={vi.fn()} isSubmitting={true} />)
    const button = screen.getByRole('button', { name: /creando/i })
    expect(button).toBeDisabled()
  })
})

describe('CreateLinkForm (yes-ui migration)', () => {
  it('renders URL field using yes-ui Input', () => {
    const inputSpy = vi.spyOn(YesUI, 'Input')
    render(<CreateLinkForm onSubmit={vi.fn()} isSubmitting={false} />)
    expect(inputSpy).toHaveBeenCalled()
    inputSpy.mockRestore()
  })

  it('renders submit button using yes-ui Button', () => {
    const buttonSpy = vi.spyOn(YesUI, 'Button')
    render(<CreateLinkForm onSubmit={vi.fn()} isSubmitting={false} />)
    expect(buttonSpy).toHaveBeenCalled()
    buttonSpy.mockRestore()
  })

  it('passes isLoading=true to yes-ui Button when isSubmitting', () => {
    const buttonSpy = vi.spyOn(YesUI, 'Button')
    render(<CreateLinkForm onSubmit={vi.fn()} isSubmitting={true} />)
    expect(buttonSpy).toHaveBeenCalledWith(
      expect.objectContaining({ isLoading: true }),
      undefined
    )
    buttonSpy.mockRestore()
  })

  it('wires TagInput to form state — adding a tag appears in onSubmit payload', async () => {
    const onSubmit = vi.fn().mockResolvedValue({})
    const user = userEvent.setup()
    render(<CreateLinkForm onSubmit={onSubmit} isSubmitting={false} />)

    // Add a tag via TagInput
    const tagInput = screen.getByRole('textbox', { name: /etiquetas|añadir/i })
    await user.type(tagInput, 'promo')
    await user.keyboard('{Enter}')

    // Fill required URL field and submit
    await user.type(screen.getByLabelText(/url de destino/i), 'https://yes.engineering')
    await user.click(screen.getByRole('button', { name: /crear enlace/i }))

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ tags: ['promo'] })
      )
    })
  })
})
