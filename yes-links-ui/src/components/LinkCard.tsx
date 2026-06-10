'use client'

import React, { useState } from 'react'
import { Check, Copy, ExternalLink, Pencil, Trash2 } from 'lucide-react'
import { Card, Badge, ActionMenu } from '@yesbpo/ui'
import type { ActionMenuItem } from '@yesbpo/ui'
import { logger } from '@/lib/logger'
import { i18n } from '@/lib/i18n'

export interface Link {
  id: string
  short_code: string
  target_url: string
  campaign?: string
  tags?: string[]
  clicks?: number
  sparkline_data?: number[]
  status?: 'active' | 'inactive' | 'expired' | 'pending'
}

interface LinkCardProps {
  link: Link
  viewMode?: 'grid' | 'list'
  onEdit?: (link: Link) => void
  onDelete?: (id: string) => void
}

type BadgeVariant = 'success' | 'error' | 'warning' | 'info' | 'neutral' | 'blue'

const STATUS_VARIANT: Record<string, BadgeVariant> = {
  active: 'success',
  inactive: 'neutral',
  expired: 'error',
  pending: 'warning',
}

const STATUS_LABEL: Record<string, string> = {
  active: 'Activo',
  inactive: 'Inactivo',
  expired: 'Vencido',
  pending: 'Pendiente',
}

const t = i18n.links.list

function renderSparkline(data: number[] = [], width: number, height: number, id: string) {
  if (data.length === 0) return null

  const padding = 4
  const maxVal = Math.max(...data, 1)
  const minVal = Math.min(...data)
  const range = maxVal - minVal || 1

  const points = data.map((value, index) => {
    const x = (index / Math.max(data.length - 1, 1)) * (width - padding * 2) + padding
    const y = height - padding - ((value - minVal) / range) * (height - padding * 2)
    return { x, y }
  })

  const pointsString = points.map((p) => `${p.x},${p.y}`).join(' ')

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <defs>
        <linearGradient id={`sparkline-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--yl-chart-primary)" stopOpacity={0.18} />
          <stop offset="100%" stopColor="var(--yl-chart-primary)" stopOpacity={0} />
        </linearGradient>
      </defs>
      <path
        d={`M ${points[0].x},${height} L ${pointsString} L ${points[points.length - 1].x},${height} Z`}
        fill={`url(#sparkline-${id})`}
      />
      <polyline
        fill="none"
        stroke="var(--yl-chart-primary)"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pointsString}
      />
    </svg>
  )
}

export function LinkCard({ link, viewMode = 'list', onEdit, onDelete }: LinkCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard?.writeText(link.short_code)
    setCopied(true)
    logger.info({ event: 'link_copy_clicked', short_code: link.short_code }, 'Short code copied to clipboard')
    setTimeout(() => setCopied(false), 2000)
  }

  const statusVariant: BadgeVariant = link.status ? (STATUS_VARIANT[link.status] ?? 'neutral') : 'neutral'
  const statusLabel = link.status ? (STATUS_LABEL[link.status] ?? link.status) : ''

  const menuItems: ActionMenuItem[] = [
    ...(onEdit
      ? [{ label: t.edit, icon: Pencil, onClick: () => onEdit(link) }]
      : []),
    ...(onDelete
      ? [{ label: t.delete, icon: Trash2, onClick: () => onDelete(link.id), danger: true }]
      : []),
  ]

  const statusBadge = link.status ? (
    <Badge
      variant={statusVariant}
      data-testid={`link-status-badge-${link.id}`}
    >
      {statusLabel}
    </Badge>
  ) : null

  const actionsMenu = menuItems.length > 0 ? (
    <ActionMenu items={menuItems} data-testid={`link-action-menu-${link.id}`} />
  ) : null

  if (viewMode === 'grid') {
    return (
      <Card
        data-testid={`link-card-${link.id}`}
        style={{ height: '100%' }}
        header={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              type="button"
              onClick={handleCopy}
              style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--yes-font-mono)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--yes-color-text)', letterSpacing: '-0.01em' }}>
                {link.short_code}
              </span>
              {copied ? (
                <Check size={14} style={{ color: 'var(--yes-color-success)' }} />
              ) : (
                <Copy size={12} style={{ color: 'var(--yes-color-text-subtle)', opacity: 0.7 }} />
              )}
            </button>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              {statusBadge}
              {actionsMenu}
            </div>
          </div>
        }
        footer={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: 'var(--yes-color-text-muted)' }}>
              {link.clicks?.toLocaleString() ?? 0} clicks
            </span>
            <div style={{ display: 'flex', gap: 4 }}>
              {link.tags?.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: 'var(--yes-color-surface-subtle)',
                    borderRadius: 'var(--yes-radius-sm)',
                    padding: '2px 6px',
                    fontSize: 11,
                    color: 'var(--yes-color-text-muted)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        }
      >
        <div>
          <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: 'var(--yes-color-text-subtle)', letterSpacing: '0.08em', marginBottom: 8 }}>
            {link.campaign ?? 'General'}
          </div>
          <div style={{ marginBottom: 12, minHeight: 48 }}>
            {renderSparkline(link.sparkline_data, 220, 48, link.id)}
          </div>
          <div
            style={{
              fontSize: 12,
              color: 'var(--yes-color-text-muted)',
              fontFamily: 'var(--yes-font-mono)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {link.target_url}
          </div>
        </div>
      </Card>
    )
  }

  // list view
  return (
    <Card data-testid={`link-card-${link.id}`}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {/* Short code */}
        <div style={{ width: 118, flexShrink: 0 }}>
          <button
            type="button"
            onClick={handleCopy}
            style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--yes-font-mono)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--yes-color-text)', letterSpacing: '-0.01em' }}>
              {link.short_code}
            </span>
            {copied ? (
              <Check size={13} style={{ color: 'var(--yes-color-success)' }} />
            ) : (
              <Copy size={11} style={{ color: 'var(--yes-color-text-subtle)', opacity: 0.7 }} />
            )}
          </button>
        </div>

        {/* Target URL + campaign/tags */}
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: 'var(--yes-color-text-subtle)', letterSpacing: '0.08em' }}>
              {link.campaign ?? 'General'}
            </span>
            {link.tags?.slice(0, 3).map((tag) => (
              <span
                key={tag}
                style={{
                  background: 'var(--yes-color-surface-subtle)',
                  borderRadius: 'var(--yes-radius-sm)',
                  padding: '1px 5px',
                  fontSize: 8,
                  color: 'var(--yes-color-text-muted)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <div
            style={{
              fontSize: 12,
              color: 'var(--yes-color-text-muted)',
              fontFamily: 'var(--yes-font-mono)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {link.target_url}
          </div>
        </div>

        {/* Sparkline */}
        <div style={{ width: 136, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {renderSparkline(link.sparkline_data, 118, 34, link.id)}
        </div>

        {/* Clicks */}
        <div style={{ width: 70, flexShrink: 0, textAlign: 'right' }}>
          <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: 'var(--yes-color-text-subtle)', letterSpacing: '0.08em' }}>
            Clicks
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--yes-color-text)', fontFamily: 'var(--yes-font-mono)' }}>
            {link.clicks?.toLocaleString() ?? 0}
          </div>
        </div>

        {/* Status badge */}
        {statusBadge}

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <button
            type="button"
            onClick={() => window.open(link.target_url, '_blank')}
            style={{ padding: '6px', borderRadius: 'var(--yes-radius-sm)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--yes-color-text-muted)', display: 'flex', alignItems: 'center' }}
            aria-label="Abrir enlace"
          >
            <ExternalLink size={14} strokeWidth={1.75} />
          </button>
          {actionsMenu}
        </div>
      </div>
    </Card>
  )
}
