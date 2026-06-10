'use client';

import React from 'react';
import { AlertCircle, Link2, MousePointerClick, Target, TrendingUp } from 'lucide-react';
import { KPICard } from '@yesbpo/ui';
import { i18n } from '@/lib/i18n';

type State = 'idle' | 'loading' | 'success' | 'error';

export interface KPIStatsData {
  total_clicks: number;
  total_links: number;
  active_links: number;
  ctr: number;
  trends?: {
    clicks?: number;
    ctr?: number;
  };
}

export interface KPIStatsProps {
  state: State;
  data: KPIStatsData | null;
  error?: string;
}

/**
 * Converts a numeric trend value to the delta string expected by @yes/ui KPICard.
 * Returns undefined when no trend is provided.
 */
function formatDelta(trend: number | undefined): string | undefined {
  if (trend === undefined) return undefined;
  return trend >= 0 ? `+${trend}%` : `${trend}%`;
}

export const KPIStats: React.FC<KPIStatsProps> = ({ state, data, error }) => {
  const t = i18n.analytics;

  if (state === 'loading') {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            data-testid="kpi-skeleton"
            className="h-[112px] animate-pulse"
            style={{
              borderRadius: 'var(--yes-radius-xl)',
              background: 'var(--yl-surface-primary)',
              border: '1px solid var(--yl-border-subtle)',
            }}
          />
        ))}
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div
        className="yes-link-root flex items-center gap-3 p-6"
        style={{
          borderRadius: 'var(--yes-radius-xl)',
          background: 'var(--yl-error-light)',
          border: '1px solid color-mix(in srgb, var(--yl-error) 18%, white)',
        }}
      >
        <AlertCircle className="h-5 w-5 text-[var(--yl-error)]" />
        <p className="text-sm font-medium text-[var(--yl-error)]">{error || t.failed}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <KPICard
        label="TOTAL CLICKS"
        value={data?.total_clicks.toLocaleString() ?? '0'}
        icon={MousePointerClick}
        delta={formatDelta(data?.trends?.clicks)}
        deltaLabel="últimos 30 días"
      />
      <KPICard
        label="TOTAL LINKS"
        value={data?.total_links.toLocaleString() ?? '0'}
        icon={Link2}
      />
      <KPICard
        label="ACTIVE LINKS"
        value={data?.active_links.toLocaleString() ?? '0'}
        icon={Target}
      />
      <KPICard
        label="CTR"
        value={`${data?.ctr ?? 0}%`}
        icon={TrendingUp}
        delta={formatDelta(data?.trends?.ctr)}
        deltaLabel="promedio"
      />
    </div>
  );
};
