import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { LinkList } from './LinkList'

describe('LinkList (State Machine & Tokens)', () => {
  it('should render a loading state (skeleton)', () => {
    render(<LinkList state="loading" links={[]} />)
    expect(screen.getByTestId('link-list-loading')).toBeDefined()
  })

  it('should render an empty state when no links are provided', () => {
    render(<LinkList state="empty" links={[]} onCreateFirst={() => {}} />)
    expect(screen.getByText(/no se encontraron enlaces/i)).toBeDefined()
    expect(screen.getByRole('button', { name: /crear tu primer enlace/i })).toBeDefined()
  })

  it('should render an error state with a retry action', () => {
    const onRetry = vi.fn()
    render(<LinkList state="error" links={[]} onRetry={onRetry} error="Error detallado" />)
    
    expect(screen.getByText(/error al cargar los enlaces/i)).toBeDefined()
    expect(screen.getByText(/error detallado/i)).toBeDefined()
    const retryButton = screen.getByRole('button', { name: /reintentar/i })
    retryButton.click()
    expect(onRetry).toHaveBeenCalled()
  })

  it('should render a list of links in success state and handle actions', () => {
    const onEdit = vi.fn()
    const onDelete = vi.fn()
    const mockLinks = [
      { id: '1', short_code: 'abc12', target_url: 'https://google.com', campaign: 'test' }
    ]
    render(<LinkList state="success" links={mockLinks} onEdit={onEdit} onDelete={onDelete} />)
    
    expect(screen.getByText('abc12')).toBeDefined()

    // Open ActionMenu to expose edit/delete items
    const menuTrigger = screen.getByRole('button', { name: /más acciones/i })
    fireEvent.click(menuTrigger)

    // Check Edit Action
    const editButton = screen.getByRole('menuitem', { name: /editar/i })
    fireEvent.click(editButton)
    expect(onEdit).toHaveBeenCalledWith(mockLinks[0])

    // Re-open menu for delete
    fireEvent.click(menuTrigger)

    // Check Delete Action
    const deleteButton = screen.getByRole('menuitem', { name: /eliminar/i })
    fireEvent.click(deleteButton)
    expect(onDelete).toHaveBeenCalledWith('1')
  })
})
