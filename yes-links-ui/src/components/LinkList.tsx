import React from 'react'
import { RefreshCw, PlusCircle } from 'lucide-react'
import { EmptyState, Skeleton } from '@yesbpo/ui'
import { i18n } from '@/lib/i18n'
import { LinkCard, Link } from './LinkCard'

type State = 'idle' | 'loading' | 'success' | 'empty' | 'error'

interface LinkListProps {
  state: State
  links: Link[]
  viewMode?: 'grid' | 'list'
  error?: string
  onRetry?: () => void
  onCreateFirst?: () => void
  onEdit?: (link: Link) => void
  onDelete?: (id: string) => void
}

export const LinkList: React.FC<LinkListProps> = ({
  state,
  links,
  viewMode = 'list',
  error,
  onRetry,
  onCreateFirst,
  onEdit,
  onDelete,
}) => {
  const t = i18n.links.list

  if (state === 'loading') {
    return (
      <div data-testid="link-list-loading" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} height={64} borderRadius="var(--yes-radius-card)" />
        ))}
      </div>
    )
  }

  if (state === 'error') {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          padding: '32px 24px',
          border: '1px solid var(--yes-color-danger-subtle)',
          borderRadius: 'var(--yes-radius-card)',
          background: 'var(--yes-color-danger-subtle)',
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: 14, color: 'var(--yes-color-danger)', fontWeight: 600, margin: 0 }}>
          {t.errorTitle}
        </p>
        <p style={{ fontSize: 13, color: 'var(--yes-color-text-muted)', margin: 0 }}>
          {error ?? t.errorSubtitle}
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 16px',
              borderRadius: 'var(--yes-radius-btn)',
              background: 'var(--yes-color-danger)',
              color: 'var(--yes-color-surface)',
              border: 'none',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <RefreshCw size={14} strokeWidth={1.75} />
            {t.retry}
          </button>
        )}
      </div>
    )
  }

  if (state === 'empty' || (state === 'success' && links.length === 0)) {
    return (
      <EmptyState
        icon={PlusCircle}
        title={t.emptyTitle}
        description={t.emptySubtitle}
        action={onCreateFirst ? { label: t.createFirst, onClick: onCreateFirst } : undefined}
      />
    )
  }

  return (
    <div
      style={
        viewMode === 'grid'
          ? { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }
          : { display: 'flex', flexDirection: 'column', gap: 12 }
      }
    >
      {links.map((link) => (
        <LinkCard
          key={link.id}
          link={link}
          viewMode={viewMode}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
