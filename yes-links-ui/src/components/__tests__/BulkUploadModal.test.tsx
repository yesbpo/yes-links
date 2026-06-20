import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { BulkUploadModal } from '../BulkUploadModal'

describe('BulkUploadModal (@yes/ui Modal-based)', () => {
  it('renders when open is true', () => {
    render(
      <BulkUploadModal
        open={true}
        onClose={vi.fn()}
        onProcess={vi.fn()}
        isProcessing={false}
      />
    )
    // @yes/ui Modal renders a dialog
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('does not render dialog when open is false', () => {
    render(
      <BulkUploadModal
        open={false}
        onClose={vi.fn()}
        onProcess={vi.fn()}
        isProcessing={false}
      />
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('has a file upload input', () => {
    render(
      <BulkUploadModal
        open={true}
        onClose={vi.fn()}
        onProcess={vi.fn()}
        isProcessing={false}
      />
    )
    const input = screen.getByTestId('file-input')
    expect(input).toBeInTheDocument()
    expect((input as HTMLInputElement).type).toBe('file')
  })

  it('calls onClose when cancel button is clicked', () => {
    const onClose = vi.fn()
    render(
      <BulkUploadModal
        open={true}
        onClose={onClose}
        onProcess={vi.fn()}
        isProcessing={false}
      />
    )
    // @yes/ui Modal has a close button with aria-label="Cerrar"
    const closeBtn = screen.getByRole('button', { name: /cerrar/i })
    fireEvent.click(closeBtn)
    expect(onClose).toHaveBeenCalled()
  })
})
