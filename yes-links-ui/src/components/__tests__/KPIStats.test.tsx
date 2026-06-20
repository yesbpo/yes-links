import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { KPIStats } from '../KPIStats'
import type { KPIStatsData } from '../KPIStats'

const mockData: KPIStatsData = {
  total_clicks: 1234,
  total_links: 56,
  active_links: 42,
  ctr: 7.5,
  trends: {
    clicks: 12,
    ctr: -3,
  },
}

describe('KPIStats', () => {
  it('renderiza sin errores en estado idle sin datos', () => {
    render(<KPIStats state="idle" data={null} />)
    // Should render the grid (4 cards with default 0 values)
    expect(screen.getByText('TOTAL CLICKS')).toBeInTheDocument()
  })

  it('renderiza 4 tarjetas KPI en estado success', () => {
    render(<KPIStats state="success" data={mockData} />)
    expect(screen.getByText('TOTAL CLICKS')).toBeInTheDocument()
    expect(screen.getByText('TOTAL LINKS')).toBeInTheDocument()
    expect(screen.getByText('ACTIVE LINKS')).toBeInTheDocument()
    expect(screen.getByText('CTR')).toBeInTheDocument()
  })

  it('muestra los valores correctos de cada KPI', () => {
    render(<KPIStats state="success" data={mockData} />)
    expect(screen.getByText('1,234')).toBeInTheDocument()
    expect(screen.getByText('56')).toBeInTheDocument()
    expect(screen.getByText('42')).toBeInTheDocument()
    expect(screen.getByText('7.5%')).toBeInTheDocument()
  })

  it('muestra indicador de tendencia cuando hay datos de trend', () => {
    render(<KPIStats state="success" data={mockData} />)
    // trends.clicks = 12 → delta "+12%"
    expect(screen.getByText('+12%')).toBeInTheDocument()
    // trends.ctr = -3 → delta "-3%"
    expect(screen.getByText('-3%')).toBeInTheDocument()
  })

  it('muestra skeletons en estado loading', () => {
    render(<KPIStats state="loading" data={null} />)
    const skeletons = screen.getAllByTestId('kpi-skeleton')
    expect(skeletons).toHaveLength(4)
  })

  it('muestra error en estado error', () => {
    render(<KPIStats state="error" data={null} error="Error de red" />)
    expect(screen.getByText('Error de red')).toBeInTheDocument()
  })
})
