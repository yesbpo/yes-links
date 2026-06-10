'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { BarChart3, Download } from 'lucide-react'
import { KPIStats, type KPIStatsData } from '@/components/KPIStats'
import { PerformanceTrends, type TrendData } from '@/components/PerformanceTrends'
import { YesLinksShell } from '@/components/YesLinksShell'

const defaultKpiData: KPIStatsData = {
  total_clicks: 15430,
  total_links: 8,
  active_links: 6,
  ctr: 18.7,
  trends: {
    clicks: 12.5,
    ctr: 3.2,
  },
}

const defaultTrendData: TrendData[] = [
  { date: '2026-02-10', clicks: 146, conversions: 138 },
  { date: '2026-02-11', clicks: 116, conversions: 108 },
  { date: '2026-02-12', clicks: 154, conversions: 152 },
  { date: '2026-02-13', clicks: 156, conversions: 154 },
  { date: '2026-02-14', clicks: 226, conversions: 224 },
  { date: '2026-02-15', clicks: 228, conversions: 226 },
  { date: '2026-02-16', clicks: 168, conversions: 162 },
  { date: '2026-02-17', clicks: 118, conversions: 112 },
  { date: '2026-02-18', clicks: 108, conversions: 104 },
  { date: '2026-02-19', clicks: 188, conversions: 194 },
  { date: '2026-02-20', clicks: 198, conversions: 202 },
  { date: '2026-02-21', clicks: 156, conversions: 150 },
  { date: '2026-02-22', clicks: 224, conversions: 222 },
  { date: '2026-02-23', clicks: 228, conversions: 226 },
  { date: '2026-02-24', clicks: 132, conversions: 130 },
  { date: '2026-02-25', clicks: 128, conversions: 126 },
  { date: '2026-02-26', clicks: 172, conversions: 170 },
  { date: '2026-02-27', clicks: 204, conversions: 200 },
  { date: '2026-02-28', clicks: 220, conversions: 216 },
  { date: '2026-03-01', clicks: 154, conversions: 148 },
  { date: '2026-03-02', clicks: 212, conversions: 210 },
  { date: '2026-03-03', clicks: 134, conversions: 134 },
  { date: '2026-03-04', clicks: 134, conversions: 134 },
  { date: '2026-03-05', clicks: 222, conversions: 232 },
  { date: '2026-03-06', clicks: 238, conversions: 236 },
  { date: '2026-03-07', clicks: 234, conversions: 230 },
  { date: '2026-03-08', clicks: 236, conversions: 238 },
  { date: '2026-03-09', clicks: 184, conversions: 170 },
  { date: '2026-03-10', clicks: 112, conversions: 102 },
  { date: '2026-03-11', clicks: 146, conversions: 142 },
]

export interface GlobalStatsDataSource {
  loadStats: () => Promise<{ kpiData: KPIStatsData; trendData: TrendData[] }>
  exportReport?: () => Promise<void>
}

export interface GlobalStatsPageProps {
  dataSource?: GlobalStatsDataSource
  kpiData?: KPIStatsData
  trendData?: TrendData[]
}

export const GlobalStatsPage: React.FC<GlobalStatsPageProps> = ({
  dataSource,
  kpiData: staticKpiData,
  trendData: staticTrendData,
}) => {
  const [loadState, setLoadState] = useState<'idle' | 'loading' | 'success' | 'error'>(
    dataSource ? 'loading' : 'idle'
  )
  const [asyncKpiData, setAsyncKpiData] = useState<KPIStatsData | null>(null)
  const [asyncTrendData, setAsyncTrendData] = useState<TrendData[]>([])

  const fetchStats = useCallback(async () => {
    if (!dataSource) return
    setLoadState('loading')
    try {
      const result = await dataSource.loadStats()
      setAsyncKpiData(result.kpiData)
      setAsyncTrendData(result.trendData)
      setLoadState('success')
    } catch {
      setLoadState('error')
    }
  }, [dataSource])

  useEffect(() => {
    if (dataSource) {
      fetchStats()
    }
  }, [dataSource, fetchStats])

  const kpiData = dataSource ? asyncKpiData : (staticKpiData ?? defaultKpiData)
  const trendData = dataSource ? asyncTrendData : (staticTrendData ?? defaultTrendData)
  const kpiState = dataSource
    ? (loadState as 'idle' | 'loading' | 'success' | 'error')
    : 'success'

  return (
    <YesLinksShell activeTab="stats">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--yl-surface-tertiary)]"
              style={{ border: '1px solid var(--yl-border-subtle)' }}
            >
              <BarChart3 className="h-5 w-5 text-[var(--yl-accent-primary)]" />
            </div>
            <div>
              <h1
                className="text-[34px] font-semibold text-[var(--yl-text-primary)]"
                style={{ letterSpacing: 'var(--letter-spacing-tight)' }}
              >
                Estadísticas Globales
              </h1>
              <p
                className="text-sm text-[var(--yl-text-secondary)]"
                style={{ letterSpacing: 'var(--letter-spacing-tight)' }}
              >
                Analíticas y métricas de rendimiento de todos los enlaces
              </p>
            </div>
          </div>

          <button
            className="flex items-center gap-2 rounded-xl bg-[var(--yl-surface-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--yl-text-primary)] transition-colors hover:bg-[var(--yl-surface-tertiary)]"
            style={{
              border: '1px solid var(--yl-border-subtle)',
              boxShadow: 'var(--yl-shadow-md)',
              letterSpacing: 'var(--letter-spacing-tight)',
            }}
            onClick={() => dataSource?.exportReport?.()}
          >
            <Download className="h-4 w-4" />
            <span>Exportar Reporte</span>
          </button>
        </div>

        {dataSource && loadState === 'loading' && (
          <div data-testid="stats-loading">Cargando estadísticas...</div>
        )}

        {dataSource && loadState === 'error' && (
          <div data-testid="stats-error">Error al cargar las estadísticas.</div>
        )}

        {(!dataSource || loadState === 'success') && (
          <>
            <KPIStats state={kpiState} data={kpiData} />
            <PerformanceTrends state={kpiState} data={trendData} />
          </>
        )}
      </div>
    </YesLinksShell>
  )
}
