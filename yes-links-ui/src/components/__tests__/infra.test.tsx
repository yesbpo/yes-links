import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Button, Input, Spinner, Badge } from '@yesbpo/ui'

describe('yes-ui infrastructure', () => {
  it('Button renders without hook errors', () => {
    expect(() => render(<Button>ok</Button>)).not.toThrow()
    expect(screen.getByRole('button', { name: 'ok' })).toBeInTheDocument()
  })

  it('Input renders with label', () => {
    render(<Input label="Test field" />)
    expect(screen.getByLabelText('Test field')).toBeInTheDocument()
  })

  it('Badge renders with blue variant', () => {
    render(<Badge variant="blue" showDot={false}>tag</Badge>)
    expect(screen.getByText('tag')).toBeInTheDocument()
  })

  it('Spinner renders', () => {
    const { container } = render(<Spinner size="sm" />)
    expect(container.querySelector('[aria-label]') ?? container.querySelector('svg')).not.toBeNull()
  })
})
