import React from 'react'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { GlobalStatsPage } from '../GlobalStatsPage'
import type { KPIStatsData } from '../KPIStats'
import type { TrendData } from '../PerformanceTrends'

const mockKpiData: KPIStatsData = {
  total_clicks: 9000,
  total_links: 5,
  active_links: 4,
  ctr: 12.3,
}

const mockTrendData: TrendData[] = [
  { date: '2026-06-01', clicks: 100, conversions: 90 },
]

describe('GlobalStatsPage — dataSource mode', () => {
  it('shows loading skeleton while dataSource.loadStats is pending', () => {
    const loadStats = vi.fn().mockReturnValue(new Promise(() => {}))
    render(<GlobalStatsPage dataSource={{ loadStats }} />)
    expect(screen.getByTestId('stats-loading')).toBeInTheDocument()
  })

  it('renders KPIs when dataSource.loadStats resolves', async () => {
    const loadStats = vi.fn().mockResolvedValue({ kpiData: mockKpiData, trendData: mockTrendData })
    render(<GlobalStatsPage dataSource={{ loadStats }} />)
    await waitFor(() => expect(loadStats).toHaveBeenCalledTimes(1))
    await waitFor(() => expect(screen.queryByTestId('stats-loading')).not.toBeInTheDocument())
  })

  it('shows error state when dataSource.loadStats rejects', async () => {
    const loadStats = vi.fn().mockRejectedValue(new Error('network'))
    render(<GlobalStatsPage dataSource={{ loadStats }} />)
    await waitFor(() => expect(screen.getByTestId('stats-error')).toBeInTheDocument())
  })

  it('calls dataSource.exportReport when Exportar Reporte is clicked', async () => {
    const loadStats = vi.fn().mockResolvedValue({ kpiData: mockKpiData, trendData: mockTrendData })
    const exportReport = vi.fn().mockResolvedValue(undefined)
    render(<GlobalStatsPage dataSource={{ loadStats, exportReport }} />)
    await waitFor(() => expect(screen.queryByTestId('stats-loading')).not.toBeInTheDocument())
    fireEvent.click(screen.getByText(/Exportar Reporte/i))
    expect(exportReport).toHaveBeenCalledTimes(1)
  })

  it('falls back to static kpiData + trendData props when no dataSource', () => {
    render(<GlobalStatsPage kpiData={mockKpiData} trendData={mockTrendData} />)
    expect(screen.queryByTestId('stats-loading')).not.toBeInTheDocument()
    expect(screen.queryByTestId('stats-error')).not.toBeInTheDocument()
  })
})
