import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { RemediationToast } from '../RemediationToast'

describe('RemediationToast (@yes/ui Toast-based)', () => {
  it('renders with a message', () => {
    render(
      <RemediationToast
        type="info"
        title="Información"
        message="Este es el mensaje de notificación"
      />
    )
    expect(screen.getByText('Información')).toBeInTheDocument()
    expect(screen.getByText('Este es el mensaje de notificación')).toBeInTheDocument()
  })

  it('renders with error variant for error type', () => {
    render(
      <RemediationToast
        type="error"
        title="Error encontrado"
        message="Hubo un problema al procesar la solicitud"
      />
    )
    // Should have the toast role (role="status") from @yes/ui Toast
    const toast = screen.getByRole('status')
    expect(toast).toBeInTheDocument()
    expect(screen.getByText('Error encontrado')).toBeInTheDocument()
  })

  it('renders with success variant for success type', () => {
    render(
      <RemediationToast
        type="success"
        title="Operación exitosa"
        message="El enlace fue creado correctamente"
      />
    )
    const toast = screen.getByRole('status')
    expect(toast).toBeInTheDocument()
    expect(screen.getByText('Operación exitosa')).toBeInTheDocument()
  })

  it('has a dismiss/close mechanism via @yes/ui Toast', () => {
    const onDismiss = vi.fn()
    render(
      <RemediationToast
        type="info"
        title="Cerrable"
        message="Esta notificación se puede cerrar"
        onDismiss={onDismiss}
      />
    )
    // @yes/ui Toast close button uses aria-label="Cerrar notificación"
    const closeBtn = screen.getByRole('button', { name: /cerrar notificación/i })
    fireEvent.click(closeBtn)
    expect(onDismiss).toHaveBeenCalled()
  })

  it('renders remediation section when provided', () => {
    render(
      <RemediationToast
        type="error"
        title="Error"
        message="Mensaje de error"
        remediation="Verifica tu conexión y vuelve a intentarlo"
      />
    )
    expect(screen.getByText('Verifica tu conexión y vuelve a intentarlo')).toBeInTheDocument()
  })

  it('renders action button when provided', () => {
    const onAction = vi.fn()
    render(
      <RemediationToast
        type="warning"
        title="Advertencia"
        message="Acción requerida"
        action={{ label: 'Reintentar', onClick: onAction }}
      />
    )
    const btn = screen.getByRole('button', { name: 'Reintentar' })
    fireEvent.click(btn)
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it('renders progress info when progress is provided', () => {
    render(
      <RemediationToast
        type="info"
        title="Subiendo archivo"
        message="Procesando..."
        progress={72}
      />
    )
    expect(screen.getByText('72%')).toBeInTheDocument()
  })
})
