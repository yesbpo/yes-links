import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { ClicksChart } from '../ClicksChart'
import { PerformanceTrends } from '../PerformanceTrends'

const sampleClicks = [
  { day: '2024-01-01', count: 10 },
  { day: '2024-01-02', count: 20 },
]

const sampleTrends = [
  { date: '2024-01-01', clicks: 10, conversions: 2 },
  { date: '2024-01-02', clicks: 20, conversions: 5 },
]

describe('ClicksChart — Widget container', () => {
  it('renders inside a Widget with a title heading', () => {
    render(<ClicksChart state="success" data={sampleClicks} />)
    expect(screen.getByText('Clics por Período')).toBeInTheDocument()
  })

  it('SVG chart element is still present inside the widget', () => {
    const { container } = render(<ClicksChart state="success" data={sampleClicks} />)
    expect(container.querySelector('svg')).not.toBeNull()
  })
})

describe('PerformanceTrends — Widget container', () => {
  it('renders inside a Widget with a title heading', () => {
    render(<PerformanceTrends state="success" data={sampleTrends} />)
    expect(screen.getByText('Tendencias de Rendimiento')).toBeInTheDocument()
  })

  it('SVG chart element is still present inside the widget', () => {
    const { container } = render(<PerformanceTrends state="success" data={sampleTrends} />)
    expect(container.querySelector('svg')).not.toBeNull()
  })
})
