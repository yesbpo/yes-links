import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { TagInput } from './TagInput'

describe('TagInput', () => {
  it('renders existing tags as chips', () => {
    render(
      <TagInput
        tags={['react', 'typescript']}
        onTagAdd={vi.fn()}
        onTagRemove={vi.fn()}
      />
    )
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('chips show the tag text', () => {
    render(
      <TagInput
        tags={['react', 'typescript']}
        onTagAdd={vi.fn()}
        onTagRemove={vi.fn()}
      />
    )
    expect(screen.getByText('react')).toBeInTheDocument()
    expect(screen.getByText('typescript')).toBeInTheDocument()
  })

  it('clicking X on a chip calls onTagRemove with the tag', async () => {
    const user = userEvent.setup()
    const onTagRemove = vi.fn()
    render(
      <TagInput
        tags={['react', 'typescript']}
        onTagAdd={vi.fn()}
        onTagRemove={onTagRemove}
      />
    )
    const removeButtons = screen.getAllByRole('button', { name: /eliminar/i })
    await user.click(removeButtons[0])
    expect(onTagRemove).toHaveBeenCalledWith('react')
  })

  it('typing in the input and pressing Enter adds the tag', async () => {
    const user = userEvent.setup()
    const onTagAdd = vi.fn()
    render(
      <TagInput
        tags={[]}
        onTagAdd={onTagAdd}
        onTagRemove={vi.fn()}
      />
    )
    const input = screen.getByRole('textbox')
    await user.type(input, 'nuevo')
    await user.keyboard('{Enter}')
    expect(onTagAdd).toHaveBeenCalledWith('nuevo')
  })

  it('typing in the input and pressing comma adds the tag', async () => {
    const user = userEvent.setup()
    const onTagAdd = vi.fn()
    render(
      <TagInput
        tags={[]}
        onTagAdd={onTagAdd}
        onTagRemove={vi.fn()}
      />
    )
    const input = screen.getByRole('textbox')
    await user.type(input, 'otro,')
    expect(onTagAdd).toHaveBeenCalledWith('otro')
  })

  it('input clears after adding a tag', async () => {
    const user = userEvent.setup()
    render(
      <TagInput
        tags={[]}
        onTagAdd={vi.fn()}
        onTagRemove={vi.fn()}
      />
    )
    const input = screen.getByRole('textbox') as HTMLInputElement
    await user.type(input, 'nuevo')
    await user.keyboard('{Enter}')
    expect(input.value).toBe('')
  })
})
