import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { ActiveLinksPage } from '../ActiveLinksPage'
import type { Link } from '../LinkCard'

const mockLink: Link = {
  id: '1',
  short_code: 'TEST-01',
  target_url: 'https://example.com',
  campaign: 'Q1',
  tags: ['test'],
  clicks: 42,
  sparkline_data: [1, 2, 3],
}

describe('ActiveLinksPage — dataSource mode', () => {
  it('shows loading skeleton while dataSource.loadLinks is pending', () => {
    const loadLinks = vi.fn().mockReturnValue(new Promise(() => {}))
    render(
      <ActiveLinksPage
        dataSource={{ loadLinks }}
      />
    )
    expect(screen.getByTestId('links-loading')).toBeInTheDocument()
  })

  it('renders links returned by dataSource.loadLinks', async () => {
    const loadLinks = vi.fn().mockResolvedValue({ items: [mockLink], total: 1 })
    render(
      <ActiveLinksPage
        dataSource={{ loadLinks }}
      />
    )
    await waitFor(() => expect(screen.getByText('TEST-01')).toBeInTheDocument())
    expect(loadLinks).toHaveBeenCalledTimes(1)
  })

  it('shows error state when dataSource.loadLinks rejects', async () => {
    const loadLinks = vi.fn().mockRejectedValue(new Error('red'))
    render(<ActiveLinksPage dataSource={{ loadLinks }} />)
    await waitFor(() => expect(screen.getByTestId('links-error')).toBeInTheDocument())
  })

  it('falls back to static links prop when no dataSource', () => {
    render(<ActiveLinksPage links={[mockLink]} />)
    expect(screen.getByText('TEST-01')).toBeInTheDocument()
  })
})
