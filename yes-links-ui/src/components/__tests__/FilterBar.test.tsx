import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { FilterBar } from '../FilterBar'

// @yes/ui is inlined by Vite during test transform — first-run compile adds latency
const T = 30_000

const defaultProps = {
  campaigns: ['Campaña A', 'Campaña B'],
  tags: ['etiqueta-1', 'etiqueta-2'],
  onFilterChange: vi.fn(),
}

describe('FilterBar', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renderiza sin errores', () => {
    render(<FilterBar {...defaultProps} />)
    expect(document.body).toBeTruthy()
  }, T)

  it('renderiza un input de búsqueda', () => {
    render(<FilterBar {...defaultProps} />)
    const input = screen.getByRole('searchbox')
    expect(input).toBeInTheDocument()
  }, T)

  it('renderiza botones de filtro de campaña cuando showCampaignFilter es true', () => {
    render(<FilterBar {...defaultProps} showCampaignFilter />)
    expect(screen.getByText(/campaña/i)).toBeInTheDocument()
  }, T)

  it('renderiza botones de filtro de tags cuando showTagsFilter es true', () => {
    render(<FilterBar {...defaultProps} showTagsFilter />)
    expect(screen.getByText(/tags/i)).toBeInTheDocument()
  }, T)

  it('llama onFilterChange cuando se escribe en el buscador', async () => {
    const onFilterChange = vi.fn()
    render(<FilterBar {...defaultProps} onFilterChange={onFilterChange} />)
    const input = screen.getByRole('searchbox')
    fireEvent.change(input, { target: { value: 'test' } })
    // Wait for the 500ms debounce to fire naturally
    await waitFor(
      () => {
        expect(onFilterChange).toHaveBeenCalledWith(
          expect.objectContaining({ search: 'test' })
        )
      },
      { timeout: 2000 }
    )
  }, T)

  it('limpia el buscador cuando se hace clic en limpiar', async () => {
    const onFilterChange = vi.fn()
    render(<FilterBar {...defaultProps} onFilterChange={onFilterChange} />)
    const input = screen.getByRole('searchbox')
    fireEvent.change(input, { target: { value: 'algo' } })
    await waitFor(() => expect(onFilterChange).toHaveBeenCalled(), { timeout: 2000 })
    const limpiar = screen.getByRole('button', { name: /limpiar/i })
    fireEvent.click(limpiar)
    await waitFor(
      () => {
        const calls = onFilterChange.mock.calls
        const lastCall = calls[calls.length - 1][0]
        expect(lastCall.search).toBe('')
      },
      { timeout: 2000 }
    )
  }, T)
})
