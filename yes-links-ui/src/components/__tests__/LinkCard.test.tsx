'use client'

import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { LinkCard } from '../LinkCard'
import type { Link } from '../LinkCard'

const baseLink: Link = {
  id: 'link-1',
  short_code: 'abc123',
  target_url: 'https://example.com/promo',
  campaign: 'verano-2026',
  tags: ['promo', 'ig'],
  clicks: 42,
  status: 'active',
}

describe('LinkCard', () => {
  it('renders without crashing', () => {
    render(<LinkCard link={baseLink} />)
    expect(screen.getByTestId('link-card-link-1')).toBeInTheDocument()
  })

  it('shows the short code', () => {
    render(<LinkCard link={baseLink} />)
    expect(screen.getByText('abc123')).toBeInTheDocument()
  })

  it('shows the target URL', () => {
    render(<LinkCard link={baseLink} />)
    expect(screen.getByText('https://example.com/promo')).toBeInTheDocument()
  })

  it('shows a Badge with correct variant for active status', () => {
    render(<LinkCard link={baseLink} />)
    const badge = screen.getByTestId('link-status-badge-link-1')
    expect(badge).toBeInTheDocument()
    // Badge text
    expect(badge).toHaveTextContent(/activo/i)
  })

  it('shows a Badge with error variant for expired status', () => {
    const expiredLink: Link = { ...baseLink, id: 'link-2', status: 'expired' }
    render(<LinkCard link={expiredLink} />)
    const badge = screen.getByTestId('link-status-badge-link-2')
    expect(badge).toBeInTheDocument()
    expect(badge).toHaveTextContent(/vencido/i)
  })

  it('shows click count', () => {
    render(<LinkCard link={baseLink} />)
    expect(screen.getByText(/42/)).toBeInTheDocument()
  })

  it('action menu has Editar and Eliminar options when opened', async () => {
    const user = userEvent.setup()
    render(<LinkCard link={baseLink} onEdit={vi.fn()} onDelete={vi.fn()} />)
    const trigger = screen.getByRole('button', { name: /más acciones/i })
    await user.click(trigger)
    expect(screen.getByRole('menuitem', { name: /editar/i })).toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: /eliminar/i })).toBeInTheDocument()
  })

  it('calls onDelete with the link id when Delete is clicked', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    render(<LinkCard link={baseLink} onDelete={onDelete} />)
    const trigger = screen.getByRole('button', { name: /más acciones/i })
    await user.click(trigger)
    await user.click(screen.getByRole('menuitem', { name: /eliminar/i }))
    expect(onDelete).toHaveBeenCalledWith('link-1')
  })
})
