# @yes/links-ui — NPM Distribution Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship `@yes/links-ui` as a fully distributable npm package on GitHub Package Registry with all pages driven by injected data sources rather than hardcoded mock data.

**Architecture:** Replace the local `file:` reference to `@yes/ui` with the published `@yesbpo/ui` package, run `build:lib` to produce ESM + UMD + types dist artifacts, refactor `ActiveLinksPage` and `GlobalStatsPage` to accept async `dataSource` props (matching the pattern already used by `YesLinksDashboard`), add `baseUrl` to `useLinks`, implement the `useHandshake` internal hook, then publish.

**Tech Stack:** React 19, pnpm, Vite 7 lib mode, `vite-plugin-dts`, GitHub Package Registry (`npm.pkg.github.com`), `@yesbpo/ui@^1.2.0`, Vitest + Testing Library.

**Working directory for all commands:** `~/Projects/4Yes/yes-links/yes-links-ui`

---

## File Map

| File | Action | What changes |
|------|--------|-------------|
| `package.json` | Modify | dep `@yes/ui` → `@yesbpo/ui`, update peerDeps, add `check-dist` script, add `publishConfig` |
| `.npmrc` | Create | GitHub Package Registry auth |
| `src/components/ActiveLinksPage.tsx` | Modify | Add `ActiveLinksDataSource` prop, async loading states |
| `src/components/GlobalStatsPage.tsx` | Modify | Add `GlobalStatsDataSource` prop, async loading states |
| `src/hooks/useLinks.ts` | Modify | Add `baseUrl?: string` param |
| `src/providers/useHandshake.ts` | Create | Internal hook — token presence → `ready` boolean |
| `src/providers/YesLinksProvider.tsx` | Modify | Use `useHandshake`, expose `ready` on context |
| `src/components/__tests__/ActiveLinksPage.test.tsx` | Create | dataSource loading/success/error tests |
| `src/components/__tests__/GlobalStatsPage.test.tsx` | Create | dataSource loading/success/error tests |
| `src/providers/useHandshake.test.ts` | Create | ready=false, ready=true, no-token tests |
| All files with `from '@yes/ui'` | Modify | Rename import to `from '@yesbpo/ui'` |

---

## Task 1: Replace `@yes/ui` file: dep with published `@yesbpo/ui`

**Files:**
- Modify: `yes-links-ui/package.json`
- Modify: All `.tsx`/`.ts` files importing `'@yes/ui'`

- [ ] **Step 1: Update package.json — dep, peerDep, externals**

In `package.json`, make the following changes:

```json
{
  "dependencies": {
    "@yesbpo/ui": "^1.2.0"
  },
  "peerDependencies": {
    "next": ">=15.1.0",
    "react": ">=19.0.0",
    "react-dom": ">=19.0.0",
    "@yesbpo/ui": "^1.2.0"
  }
}
```

Remove `"@yes/ui": "file:../../yes-ui"` from `dependencies`. Keep everything else unchanged.

- [ ] **Step 2: Update vite.config.ts externals**

In `vite.config.ts`, change the `rollupOptions.external` array:

```ts
rollupOptions: {
  external: ['react', 'react-dom', 'next', '@yesbpo/ui'],
  output: {
    globals: {
      react: 'React',
      'react-dom': 'ReactDOM',
      '@yesbpo/ui': 'YesBPOUI',
    },
  },
},
```

- [ ] **Step 3: Rename all `@yes/ui` imports in source files**

Run from `yes-links-ui/`:

```bash
grep -rl "from '@yes/ui'" src/ | xargs sed -i '' "s|from '@yes/ui'|from '@yesbpo/ui'|g"
```

Verify no occurrences remain:

```bash
grep -r "from '@yes/ui'" src/
```

Expected output: empty (no matches).

- [ ] **Step 4: Install and verify types resolve**

```bash
pnpm install
pnpm exec tsc --noEmit
```

Expected: zero type errors. If `@yesbpo/ui` types are not found, confirm `node_modules/@yesbpo/ui/dist/index.d.ts` exists:

```bash
ls node_modules/@yesbpo/ui/dist/
```

Expected: `index.js`, `index.cjs`, `index.d.ts`, and token CSS files.

- [ ] **Step 5: Run full test suite — must stay GREEN**

```bash
pnpm test
```

Expected: same pass count as before this task (no regressions). Paste output.

- [ ] **Step 6: Commit**

```bash
git add package.json pnpm-lock.yaml vite.config.ts src/
git commit -m "refactor(deps): reemplazar @yes/ui file: dep con @yesbpo/ui publicado"
```

---

## Task 2: Run `build:lib` and verify dist/ artifacts

**Files:**
- Modify: `yes-links-ui/package.json` (add `check-dist` script)

- [ ] **Step 1: Run the lib build**

```bash
pnpm build:lib
```

Expected: Vite outputs to `dist/` with no errors. Watch for any "Could not resolve" warnings — those indicate missed externals.

- [ ] **Step 2: Verify required artifacts exist**

```bash
ls -lh dist/
```

Expected output (exact filenames):
```
yes-links-ui.js          ← ESM bundle
yes-links-ui.umd.cjs     ← UMD bundle
yes-links-ui.css         ← compiled Tailwind CSS
index.d.ts               ← public types entry
```

If `index.d.ts` is missing, DTS generation failed — check `vite-plugin-dts` output above.

- [ ] **Step 3: Smoke-test the ESM bundle imports the SDK surface**

```bash
node -e "
const pkg = require('./dist/yes-links-ui.umd.cjs');
const required = [
  'YesLinksProvider','YesLinksShell','YesLinksDashboard',
  'ActiveLinksPage','GlobalStatsPage','FilterBar','LinkCard',
  'LinkList','KPIStats','PerformanceTrends','CreateLinkOverlay',
  'useNotification','injectTheme'
];
required.forEach(name => {
  if (!pkg[name]) throw new Error('Missing export: ' + name);
});
console.log('All', required.length, 'exports present');
"
```

Expected: `All 13 exports present`

- [ ] **Step 4: Add `check-dist` script to package.json**

Add to the `scripts` section:

```json
"check-dist": "node -e \"const p=require('./dist/yes-links-ui.umd.cjs');['YesLinksProvider','YesLinksDashboard','ActiveLinksPage','GlobalStatsPage','KPIStats','FilterBar','LinkCard','LinkList','PerformanceTrends','CreateLinkOverlay','useNotification','injectTheme'].forEach(n=>{if(!p[n])throw new Error('Missing: '+n)});console.log('dist OK')\""
```

Run it:

```bash
pnpm check-dist
```

Expected: `dist OK`

- [ ] **Step 5: Commit**

```bash
git add dist/ package.json
git commit -m "build: generar dist/ de @yes/links-ui para distribución npm"
```

---

## Task 3: Refactor `ActiveLinksPage` to accept async `dataSource` prop

**Files:**
- Modify: `src/components/ActiveLinksPage.tsx`
- Create: `src/components/__tests__/ActiveLinksPage.test.tsx`

The current `links?: Link[]` prop stays for Storybook backward compat. When `dataSource` is provided, it takes precedence.

- [ ] **Step 1: Write the failing tests**

Create `src/components/__tests__/ActiveLinksPage.test.tsx`:

```tsx
import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { ActiveLinksPage } from '../ActiveLinksPage'
import type { Link } from '../LinkCard'

const mockLink: Link = {
  id: '1',
  short_code: 'TEST-01',
  target_url: 'https://example.com',
  campaign: 'Q1',
  tags: ['test'],
  clicks: 42,
  sparkline_data: [1, 2, 3],
}

describe('ActiveLinksPage — dataSource mode', () => {
  it('shows loading skeleton while dataSource.loadLinks is pending', () => {
    const loadLinks = vi.fn().mockReturnValue(new Promise(() => {}))
    render(
      <ActiveLinksPage
        dataSource={{ loadLinks }}
      />
    )
    expect(screen.getByTestId('links-loading')).toBeInTheDocument()
  })

  it('renders links returned by dataSource.loadLinks', async () => {
    const loadLinks = vi.fn().mockResolvedValue({ items: [mockLink], total: 1 })
    render(
      <ActiveLinksPage
        dataSource={{ loadLinks }}
      />
    )
    await waitFor(() => expect(screen.getByText('TEST-01')).toBeInTheDocument())
    expect(loadLinks).toHaveBeenCalledTimes(1)
  })

  it('shows error state when dataSource.loadLinks rejects', async () => {
    const loadLinks = vi.fn().mockRejectedValue(new Error('red'))
    render(<ActiveLinksPage dataSource={{ loadLinks }} />)
    await waitFor(() => expect(screen.getByTestId('links-error')).toBeInTheDocument())
  })

  it('falls back to static links prop when no dataSource', () => {
    render(<ActiveLinksPage links={[mockLink]} />)
    expect(screen.getByText('TEST-01')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run to confirm RED**

```bash
pnpm test src/components/__tests__/ActiveLinksPage.test.tsx
```

Expected: 4 FAILED (component doesn't accept `dataSource` yet).

- [ ] **Step 3: Implement dataSource prop on ActiveLinksPage**

Replace the top of `src/components/ActiveLinksPage.tsx` up to and including the props interface and component signature. **Keep all JSX below unchanged.** The full replacement for lines 1–82 (the imports + defaultLinks + interface):

```tsx
'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Link2, Plus } from 'lucide-react'
import { CreateLinkOverlay, type CreateLinkPayload } from '@/components/CreateLinkOverlay'
import { FilterBar } from '@/components/FilterBar'
import { LinkList } from '@/components/LinkList'
import { type Link } from '@/components/LinkCard'
import { YesLinksShell } from '@/components/YesLinksShell'

export interface ActiveLinksDataSource {
  loadLinks: (input: {
    filters: { search: string; campaign: string; tags: string }
  }) => Promise<{ items: Link[]; total?: number }>
  createLink?: (payload: CreateLinkPayload) => Promise<void>
}

export interface ActiveLinksPageProps {
  /** Async data source. When provided, drives loading/error/success states. */
  dataSource?: ActiveLinksDataSource
  /** Static links for Storybook / backward compat. Ignored when dataSource present. */
  links?: Link[]
  defaultOverlayOpen?: boolean
}
```

Then replace the component function signature and body. Find the existing:

```tsx
export const ActiveLinksPage: React.FC<ActiveLinksPageProps> = ({
  links = defaultLinks,
  defaultOverlayOpen = false,
}) => {
  const [filters, setFilters] = useState({ search: '', campaign: '', tags: '' })
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list')
  const [isCreateOpen, setIsCreateOpen] = useState(defaultOverlayOpen)

  const campaigns = Array.from(new Set(links.map((link) => link.campaign || '').filter(Boolean)))
  const tags = Array.from(new Set(links.flatMap((link) => link.tags || [])))

  const filteredLinks = useMemo(() => {
```

Replace it with:

```tsx
export const ActiveLinksPage: React.FC<ActiveLinksPageProps> = ({
  dataSource,
  links: staticLinks,
  defaultOverlayOpen = false,
}) => {
  const [filters, setFilters] = useState({ search: '', campaign: '', tags: '' })
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list')
  const [isCreateOpen, setIsCreateOpen] = useState(defaultOverlayOpen)

  // Async-loaded links (used when dataSource is provided)
  const [asyncLinks, setAsyncLinks] = useState<Link[]>([])
  const [loadState, setLoadState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const fetchLinks = useCallback(async () => {
    if (!dataSource) return
    setLoadState('loading')
    try {
      const result = await dataSource.loadLinks({ filters })
      setAsyncLinks(result.items)
      setLoadState('success')
    } catch {
      setLoadState('error')
    }
  }, [dataSource, filters])

  useEffect(() => {
    if (dataSource) { fetchLinks() }
  }, [fetchLinks, dataSource])

  // When dataSource is active, use async links; otherwise fall back to static prop
  const links = dataSource ? asyncLinks : (staticLinks ?? [])
  const listState = dataSource
    ? (loadState === 'loading' ? 'loading' : loadState === 'error' ? 'error' : links.length === 0 ? 'empty' : 'success')
    : (links.length === 0 ? 'empty' : 'success')

  const campaigns = Array.from(new Set(links.map((link) => link.campaign || '').filter(Boolean)))
  const tags = Array.from(new Set(links.flatMap((link) => link.tags || [])))

  const filteredLinks = useMemo(() => {
```

Now find the two places in the JSX where `<LinkList` is used and add the `state` prop (it already accepts one):

Find:
```tsx
<LinkList
  state="success"
```

Replace with:
```tsx
<LinkList
  state={listState}
```

Also add the loading/error `data-testid` containers. Find the JSX section that renders `<YesLinksShell activeTab="links">` and add immediately after the opening `<div className="space-y-6">`:

```tsx
{dataSource && loadState === 'loading' && (
  <div data-testid="links-loading" className="space-y-3">
    {[1, 2, 3].map((i) => (
      <div key={i} className="h-20 w-full animate-pulse rounded-xl bg-[var(--yl-surface-tertiary)]" />
    ))}
  </div>
)}
{dataSource && loadState === 'error' && (
  <div data-testid="links-error" className="rounded-xl border border-[var(--yl-border-subtle)] p-6 text-sm text-[var(--yl-text-secondary)]">
    Error al cargar los enlaces. <button type="button" onClick={fetchLinks} className="underline">Reintentar</button>
  </div>
)}
```

Finally, wire `dataSource?.createLink` into the `CreateLinkOverlay` `onSubmit`. Find:

```tsx
<CreateLinkOverlay
  isOpen={isCreateOpen}
  onClose={() => setIsCreateOpen(false)}
```

Replace with:

```tsx
<CreateLinkOverlay
  isOpen={isCreateOpen}
  onClose={() => setIsCreateOpen(false)}
  onSubmit={dataSource?.createLink
    ? async (payload) => { await dataSource.createLink!(payload); await fetchLinks() }
    : undefined}
```

- [ ] **Step 4: Run tests — GREEN**

```bash
pnpm test src/components/__tests__/ActiveLinksPage.test.tsx
```

Expected: 4 PASSED.

- [ ] **Step 5: Run full suite — no regressions**

```bash
pnpm test
```

Expected: same pass count as before Task 3. Paste output.

- [ ] **Step 6: Commit**

```bash
git add src/components/ActiveLinksPage.tsx src/components/__tests__/ActiveLinksPage.test.tsx
git commit -m "feat(pages): ActiveLinksPage acepta dataSource async con estados loading/error/success"
```

---

## Task 4: Refactor `GlobalStatsPage` to accept async `dataSource` prop

**Files:**
- Modify: `src/components/GlobalStatsPage.tsx`
- Create: `src/components/__tests__/GlobalStatsPage.test.tsx`

- [ ] **Step 1: Write the failing tests**

Create `src/components/__tests__/GlobalStatsPage.test.tsx`:

```tsx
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
    // KPIStats receives data — KPICard renders total_clicks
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
    await waitFor(() => screen.queryByTestId('stats-loading') === null)
    fireEvent.click(screen.getByText(/Exportar Reporte/i))
    expect(exportReport).toHaveBeenCalledTimes(1)
  })

  it('falls back to static kpiData + trendData props when no dataSource', () => {
    render(<GlobalStatsPage kpiData={mockKpiData} trendData={mockTrendData} />)
    // Renders without error — static data passed directly to children
    expect(screen.queryByTestId('stats-loading')).not.toBeInTheDocument()
    expect(screen.queryByTestId('stats-error')).not.toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run to confirm RED**

```bash
pnpm test src/components/__tests__/GlobalStatsPage.test.tsx
```

Expected: 5 FAILED.

- [ ] **Step 3: Implement dataSource prop on GlobalStatsPage**

Replace `GlobalStatsPage.tsx` interface and component with the following. Keep the `defaultKpiData` / `defaultTrendData` constants — they become the fallback when neither `dataSource` nor props are provided (Storybook safety net).

After the import block and existing constants, replace the props interface:

```tsx
import React, { useCallback, useEffect, useState } from 'react'
import { BarChart3, Download } from 'lucide-react'
import { KPIStats, type KPIStatsData } from '@/components/KPIStats'
import { PerformanceTrends, type TrendData } from '@/components/PerformanceTrends'
import { YesLinksShell } from '@/components/YesLinksShell'

export interface GlobalStatsDataSource {
  loadStats: () => Promise<{ kpiData: KPIStatsData; trendData: TrendData[] }>
  exportReport?: () => Promise<void>
}

export interface GlobalStatsPageProps {
  /** Async data source. When provided, drives loading/error/success states. */
  dataSource?: GlobalStatsDataSource
  /** Static data for Storybook / backward compat. Ignored when dataSource present. */
  kpiData?: KPIStatsData
  trendData?: TrendData[]
}
```

Replace the component function:

```tsx
export const GlobalStatsPage: React.FC<GlobalStatsPageProps> = ({
  dataSource,
  kpiData: staticKpiData,
  trendData: staticTrendData,
}) => {
  const [kpiData, setKpiData] = useState<KPIStatsData | null>(staticKpiData ?? null)
  const [trendData, setTrendData] = useState<TrendData[]>(staticTrendData ?? [])
  const [loadState, setLoadState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const fetchStats = useCallback(async () => {
    if (!dataSource) return
    setLoadState('loading')
    try {
      const result = await dataSource.loadStats()
      setKpiData(result.kpiData)
      setTrendData(result.trendData)
      setLoadState('success')
    } catch {
      setLoadState('error')
    }
  }, [dataSource])

  useEffect(() => {
    if (dataSource) { fetchStats() }
  }, [fetchStats, dataSource])

  const kpiState: 'loading' | 'success' | 'error' | 'idle' = dataSource ? loadState : 'success'
  const trendsState: 'loading' | 'success' | 'error' | 'idle' = dataSource ? loadState : 'success'

  return (
    <YesLinksShell activeTab="stats">
      <div className="space-y-6">
        {dataSource && loadState === 'loading' && (
          <div data-testid="stats-loading" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-28 animate-pulse rounded-xl bg-[var(--yl-surface-tertiary)]" />
              ))}
            </div>
            <div className="h-64 animate-pulse rounded-xl bg-[var(--yl-surface-tertiary)]" />
          </div>
        )}
        {dataSource && loadState === 'error' && (
          <div data-testid="stats-error" className="rounded-xl border border-[var(--yl-border-subtle)] p-6 text-sm text-[var(--yl-text-secondary)]">
            Error al cargar las estadísticas. <button type="button" onClick={fetchStats} className="underline">Reintentar</button>
          </div>
        )}
        {(!dataSource || loadState === 'success') && (
          <>
            {/* Header row */}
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
                type="button"
                onClick={() => dataSource?.exportReport?.()}
                className="flex items-center gap-2 rounded-xl bg-[var(--yl-surface-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--yl-text-primary)] transition-colors hover:bg-[var(--yl-surface-tertiary)]"
                style={{
                  border: '1px solid var(--yl-border-subtle)',
                  boxShadow: 'var(--yl-shadow-md)',
                  letterSpacing: 'var(--letter-spacing-tight)',
                }}
              >
                <Download className="h-4 w-4" />
                <span>Exportar Reporte</span>
              </button>
            </div>

            <KPIStats state={kpiState} data={kpiData} />
            <PerformanceTrends state={trendsState} data={trendData} />
          </>
        )}
      </div>
    </YesLinksShell>
  )
}
```

> Note: The "Top Links" and "By Campaign" panels from the original were hardcoded mock data (not related to any prop). Remove them — they'll be re-added when the backend exposes those aggregations. Do not add a stub or TODO.

- [ ] **Step 4: Run tests — GREEN**

```bash
pnpm test src/components/__tests__/GlobalStatsPage.test.tsx
```

Expected: 5 PASSED.

- [ ] **Step 5: Run full suite — no regressions**

```bash
pnpm test
```

Expected: same pass count as before Task 4. Paste output.

- [ ] **Step 6: Rebuild dist/ with updated pages**

```bash
pnpm build:lib && pnpm check-dist
```

Expected: `dist OK`

- [ ] **Step 7: Commit**

```bash
git add src/components/GlobalStatsPage.tsx src/components/__tests__/GlobalStatsPage.test.tsx
git commit -m "feat(pages): GlobalStatsPage acepta dataSource async con estados loading/error/success"
```

---

## Task 5: Add `baseUrl` param to `useLinks`

**Files:**
- Modify: `src/hooks/useLinks.ts`
- Modify: `src/hooks/useLinks.test.ts` (add one new test)

- [ ] **Step 1: Add the failing test**

In `src/hooks/useLinks.test.ts`, add this test inside the existing `describe` block:

```ts
it('uses provided baseUrl to build fetch URL', async () => {
  const fetchSpy = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ items: [] }),
  })
  vi.stubGlobal('fetch', fetchSpy)

  const { result } = renderHook(() =>
    useLinks({ baseUrl: 'http://yes-links.local:8001' })
  )
  await waitFor(() => expect(result.current.state).toBe('success'))

  expect(fetchSpy).toHaveBeenCalledWith(
    expect.stringContaining('http://yes-links.local:8001/api/v1/links'),
    expect.any(Object)
  )
  vi.unstubAllGlobals()
})
```

- [ ] **Step 2: Run to confirm RED**

```bash
pnpm test src/hooks/useLinks.test.ts
```

Expected: 1 new test FAILED (the test using the default URL path passes, the baseUrl test fails).

- [ ] **Step 3: Update `UseLinksParams` and fetch logic in `useLinks.ts`**

In `src/hooks/useLinks.ts`, update the `UseLinksParams` interface:

```ts
interface UseLinksParams {
  tags?: string;
  campaign?: string;
  search?: string;
  limit?: number;
  baseUrl?: string;
}
```

In the `useLinks` function, extract `baseUrl` and change the URL construction:

```ts
export const useLinks = (params: UseLinksParams = {}): UseLinksResult => {
  const [links, setLinks] = useState<Link[]>([]);
  const [state, setState] = useState<State>('idle');
  const [error, setError] = useState<Error | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const limit = params.limit ?? 20;
  const tags = params.tags;
  const campaign = params.campaign;
  const search = params.search;
  const baseUrl = params.baseUrl ?? (typeof window !== 'undefined' ? window.location.origin : 'http://localhost');

  const fetchLinks = useCallback(async () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setState('loading');
    setError(null);

    await withTrace('useLinks.fetch', { tags: tags || 'none', campaign: campaign || 'none', limit }, async () => {
      try {
        const url = new URL('/api/v1/links', baseUrl);
        url.searchParams.set('limit', limit.toString());
        if (tags) url.searchParams.set('tags', tags);
        if (campaign) url.searchParams.set('campaign', campaign);
        if (search) url.searchParams.set('search', search);

        const requestId = generateRequestId();
        const response = await fetch(url.toString(), {
          signal: abortController.signal,
          headers: { 'x-request-id': requestId, 'Content-Type': 'application/json' },
        });

        if (!response.ok) throw new Error(`Failed to fetch links: ${response.status}`);

        const data = await response.json();
        if (!abortController.signal.aborted) {
          setLinks(data.items || []);
          setState('success');
        }
      } catch (err: any) {
        if (err.name === 'AbortError') return;
        setState('error');
        setError(err);
      }
    });
  }, [tags, campaign, search, limit, baseUrl]);

  useEffect(() => {
    fetchLinks();
    return () => { abortControllerRef.current?.abort(); };
  }, [fetchLinks]);

  return { links, state, error, mutate: fetchLinks };
};
```

- [ ] **Step 4: Run tests — GREEN**

```bash
pnpm test src/hooks/useLinks.test.ts
```

Expected: all tests PASSED including the new baseUrl test.

- [ ] **Step 5: Commit**

```bash
git add src/hooks/useLinks.ts src/hooks/useLinks.test.ts
git commit -m "feat(hooks): agregar baseUrl a useLinks para soporte de embed cross-origin"
```

---

## Task 6: Implement `useHandshake` internal hook

**Files:**
- Create: `src/providers/useHandshake.ts`
- Create: `src/providers/useHandshake.test.ts`
- Modify: `src/providers/YesLinksProvider.tsx` (add `ready` to context)

This is an internal hook — it is **not** added to `src/index.ts`. It drives the `ready` state on `YesLinksContext` so that embedding apps can gate rendering on token validation.

- [ ] **Step 1: Write the failing tests**

Create `src/providers/useHandshake.test.ts`:

```ts
import { renderHook, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { useHandshake } from './useHandshake'

afterEach(() => vi.unstubAllGlobals())

describe('useHandshake', () => {
  it('returns ready=false when no token provided', () => {
    const { result } = renderHook(() => useHandshake(''))
    expect(result.current.ready).toBe(false)
  })

  it('returns ready=true immediately when token is a non-empty string', () => {
    const { result } = renderHook(() => useHandshake('tok-abc123'))
    expect(result.current.ready).toBe(true)
  })

  it('returns ready=false when token is whitespace only', () => {
    const { result } = renderHook(() => useHandshake('   '))
    expect(result.current.ready).toBe(false)
  })
})
```

- [ ] **Step 2: Run to confirm RED**

```bash
pnpm test src/providers/useHandshake.test.ts
```

Expected: 3 FAILED (file does not exist).

- [ ] **Step 3: Implement `useHandshake.ts`**

Create `src/providers/useHandshake.ts`:

```ts
/**
 * useHandshake — validates an embed token and returns ready state.
 *
 * Phase 1: token-presence check. Phase 2 will add a backend round-trip to
 * POST /api/v1/auth/validate when yes-links implements token issuance.
 */
export interface HandshakeResult {
  ready: boolean
}

export const useHandshake = (token: string): HandshakeResult => {
  const ready = typeof token === 'string' && token.trim().length > 0
  return { ready }
}
```

- [ ] **Step 4: Run tests — GREEN**

```bash
pnpm test src/providers/useHandshake.test.ts
```

Expected: 3 PASSED.

- [ ] **Step 5: Wire `ready` into `YesLinksContext`**

In `src/providers/YesLinksProvider.tsx`, update the context type and provider to expose `ready`:

```tsx
'use client'

import React, { createContext, useContext, useEffect, useRef } from 'react'
import { injectTheme } from '@/theme/themeInjector'
import { themes } from '@/theme/presets'
import { useHandshake } from './useHandshake'

interface YesLinksContextType {
  token: string | null
  theme?: any
  ready: boolean
}

export const YesLinksContext = createContext<YesLinksContextType | null>(null)

export const YesLinksProvider: React.FC<{
  token: string
  theme?: 'corporate' | 'dark' | 'midnight' | any
  children: React.ReactNode
}> = ({ token, theme = 'corporate', children }) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const { ready } = useHandshake(token)

  useEffect(() => {
    if (rootRef.current) {
      try {
        const resolvedTheme = typeof theme === 'string' ? themes[theme] : theme
        if (resolvedTheme) {
          injectTheme(resolvedTheme, rootRef.current)
        }
      } catch (err) {
        // theme injection is best-effort
      }
    }
  }, [theme])

  return (
    <YesLinksContext.Provider value={{ token, theme, ready }}>
      <div ref={rootRef} className="yes-link-root">
        {ready ? children : null}
      </div>
    </YesLinksContext.Provider>
  )
}

export const useYesLinks = () => {
  const context = useContext(YesLinksContext)
  if (!context) {
    throw new Error('useYesLinks must be used within a YesLinksProvider')
  }
  return context
}
```

- [ ] **Step 6: Run full suite — no regressions**

```bash
pnpm test
```

Expected: same pass count as before + 3 new useHandshake tests. Paste output.

- [ ] **Step 7: Rebuild dist/**

```bash
pnpm build:lib && pnpm check-dist
```

Expected: `dist OK`

- [ ] **Step 8: Commit**

```bash
git add src/providers/useHandshake.ts src/providers/useHandshake.test.ts src/providers/YesLinksProvider.tsx
git commit -m "feat(providers): implementar useHandshake — token presence gate en YesLinksProvider"
```

---

## Task 7: Configure `publishConfig` and publish to GitHub Package Registry

**Files:**
- Modify: `yes-links-ui/package.json`
- Create: `yes-links-ui/.npmrc`

- [ ] **Step 1: Add publishConfig to package.json**

Add to `package.json` (alongside the existing `"private": false`):

```json
"publishConfig": {
  "registry": "https://npm.pkg.github.com",
  "access": "restricted"
}
```

Confirm the package `name` is `@yes/links-ui` — if it needs to match the GitHub org, it must be `@yesbpo/links-ui`. Check the org name used for `@yesbpo/ui`:

```bash
node -e "console.log(require('./node_modules/@yesbpo/ui/package.json').name)"
```

If the org is `yesbpo`, rename the package in `package.json` to `@yesbpo/links-ui` and update the `exports` path names accordingly. The `name` field in package.json must match the GitHub org that owns the repo (`yesbpo` or whatever org `yes-links` lives under on GitHub).

- [ ] **Step 2: Create `.npmrc` for registry auth**

Create `yes-links-ui/.npmrc`:

```
@yesbpo:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Replace `@yesbpo` with whatever org scope matches the package name resolved in Step 1.

Add `.npmrc` to `.gitignore` only if it doesn't already exist there — the file contains a token reference via env var (not a raw secret), so it IS safe to commit.

- [ ] **Step 3: Verify GITHUB_TOKEN is set**

```bash
echo $GITHUB_TOKEN | head -c 20
```

Expected: the first 20 chars of a GitHub PAT with `write:packages` scope. If not set, export it:

```bash
export GITHUB_TOKEN=<your-PAT-with-write:packages-scope>
```

- [ ] **Step 4: Dry-run with `pnpm pack`**

```bash
pnpm pack --dry-run 2>&1 | head -40
```

Expected: lists `dist/yes-links-ui.js`, `dist/yes-links-ui.umd.cjs`, `dist/yes-links-ui.css`, `dist/index.d.ts`, `package.json`. Verify no `src/` files are included (they shouldn't be — `files: ["dist"]` in package.json gates this).

- [ ] **Step 5: Run final build + check**

```bash
pnpm build:lib && pnpm check-dist
```

Expected: `dist OK`

- [ ] **Step 6: Publish**

```bash
pnpm publish --no-git-checks
```

Expected output includes:
```
npm notice Publishing to https://npm.pkg.github.com
+ @yes/links-ui@0.1.0
```

If publish fails with 401: the GITHUB_TOKEN lacks `write:packages` permission or the token isn't set in `.npmrc` correctly.
If publish fails with 409 (version already exists): bump the `version` in package.json to `0.1.1` and rebuild before republishing.

- [ ] **Step 7: Verify the package is installable**

From a scratch directory or another project in the monorepo that has the registry configured, run:

```bash
cd /tmp && mkdir verify-pkg && cd verify-pkg
echo '{"name":"test","private":true}' > package.json
echo '@yesbpo:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}' > .npmrc
npm install @yes/links-ui
node -e "const p = require('@yes/links-ui'); console.log(Object.keys(p).join(', '))"
```

Expected: lists all 13 exported names.

- [ ] **Step 8: Commit**

```bash
git add package.json .npmrc
git commit -m "build: configurar publishConfig y publicar @yes/links-ui en GitHub Package Registry"
```

---

## Self-Review

### Spec coverage

| Requirement | Covered by |
|-------------|-----------|
| Swap file: dep to registry | Task 1 |
| Build and verify dist/ | Task 2 |
| `ActiveLinksPage` async dataSource | Task 3 |
| `GlobalStatsPage` async dataSource | Task 4 |
| `useLinks` baseUrl param | Task 5 |
| `useHandshake` internal hook | Task 6 |
| `ready` on YesLinksContext | Task 6 |
| publishConfig + .npmrc | Task 7 |
| pnpm pack dry-run verification | Task 7 |
| Publish to GitHub Package Registry | Task 7 |

### Known deferred items (out of scope for this plan)

- `useHandshake` Phase 2: backend round-trip to `POST /api/v1/auth/validate` — deferred until yes-links implements token issuance
- `BulkUpload` / `BulkUploadModal` not added to SDK surface — they exist but are not exported; add when AppCenter needs them
- `PerformanceTrends` does not yet support `state="loading"` skeleton — the component accepts `state` but only renders a Skeleton container for loading. Acceptable for v0.1.0.
- The "Top Links" and "By Campaign" hardcoded panels removed from `GlobalStatsPage` in Task 4 — restore when `GET /campaigns/stats` backend endpoint exists
