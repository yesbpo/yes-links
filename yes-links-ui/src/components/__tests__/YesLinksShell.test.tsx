import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { YesLinksShell } from '../YesLinksShell'

describe('YesLinksShell', () => {
  it('renderiza sin errores', () => {
    render(
      <YesLinksShell activeTab="links" onNavigate={vi.fn()}>
        <div>Contenido</div>
      </YesLinksShell>
    )
    expect(screen.getByRole('navigation', { name: /navegación/i })).toBeInTheDocument()
  })

  it('muestra el nombre de la aplicación YES Links', () => {
    render(
      <YesLinksShell activeTab="links" onNavigate={vi.fn()}>
        <div />
      </YesLinksShell>
    )
    expect(screen.getAllByText(/YES Links/i).length).toBeGreaterThanOrEqual(1)
  })

  it('renderiza todos los ítems de navegación', () => {
    render(
      <YesLinksShell activeTab="links" onNavigate={vi.fn()}>
        <div />
      </YesLinksShell>
    )
    // Links / "Enlaces Activos" nav item
    expect(screen.getByText(/enlaces activos/i)).toBeInTheDocument()
    // Stats / "Estadísticas Globales" nav item
    expect(screen.getByText(/estadísticas/i)).toBeInTheDocument()
  })

  it('el ítem activo tiene aria-current="page"', () => {
    render(
      <YesLinksShell activeTab="links" onNavigate={vi.fn()}>
        <div />
      </YesLinksShell>
    )
    const activeItem = screen.getByRole('button', { name: /enlaces activos/i })
    expect(activeItem).toHaveAttribute('aria-current', 'page')
  })

  it('el ítem inactivo no tiene aria-current', () => {
    render(
      <YesLinksShell activeTab="links" onNavigate={vi.fn()}>
        <div />
      </YesLinksShell>
    )
    const inactiveItem = screen.getByRole('button', { name: /estadísticas/i })
    expect(inactiveItem).not.toHaveAttribute('aria-current')
  })

  it('los ítems de navegación llaman onNavigate al hacer clic', async () => {
    const user = userEvent.setup()
    const onNavigate = vi.fn()
    render(
      <YesLinksShell activeTab="links" onNavigate={onNavigate}>
        <div />
      </YesLinksShell>
    )
    await user.click(screen.getByRole('button', { name: /estadísticas/i }))
    expect(onNavigate).toHaveBeenCalledTimes(1)
  })

  it('usa rol nav para accesibilidad', () => {
    render(
      <YesLinksShell activeTab="stats" onNavigate={vi.fn()}>
        <div />
      </YesLinksShell>
    )
    expect(screen.getByRole('navigation', { name: /navegación/i })).toBeInTheDocument()
  })

  it('renderiza children', () => {
    render(
      <YesLinksShell activeTab="links" onNavigate={vi.fn()}>
        <div data-testid="child">Hijo</div>
      </YesLinksShell>
    )
    expect(screen.getByTestId('child')).toBeInTheDocument()
  })
})
