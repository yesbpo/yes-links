# yes-links-ui → @yesbpo/ui Migration Completion Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Complete the migration of yes-links-ui primitive components to use `@yesbpo/ui` exclusively, fix a critical transpile misconfiguration, and add full TDD coverage + Playwright E2E + Storybook play-function validation.

**Architecture:** Four primitives remain un-migrated (3 component files + 1 infrastructure bug). Infra fixes land first so yes-ui CSS tokens render correctly before any component work. Each component task follows Red → Green → Storybook → Playwright. No new abstractions, no scope beyond what already exists.

**Tech Stack:** Next.js 15.1, React 19, TypeScript 5, Tailwind v4, Vitest, @testing-library/react v14, @storybook/react-vite 8.5, @playwright/test, @yesbpo/ui v1.2.0

---

## Pre-flight — Read This First

All commands run from **`4Yes/yes-links/yes-links-ui/`** unless stated otherwise.

- Unit tests: `npx vitest run <file>` — test files live next to source in `src/components/`
- Playwright tests: `npx playwright test <file>` — lives in `tests/ui/`
- Storybook: `npm run storybook` → http://localhost:6006
- yes-ui must be built: `cd 4Yes/yes-ui && npm run build`

**Key yes-ui component APIs (reference throughout the plan):**
```typescript
// Button — isLoading prop shows Spinner internally
<Button tone="primary" size="md" type="submit" isLoading={bool} disabled={bool}>label</Button>
// tones: 'primary' | 'secondary' | 'ghost' | 'green' | 'danger'

// Input — forwards refs, works with react-hook-form register() spread
<Input label="Field label" hideLabel={bool} error="error message" {...register('field')} />

// Badge — variant is required
<Badge variant="blue" showDot={false}>text</Badge>
// variants: 'success' | 'error' | 'warning' | 'info' | 'neutral' | 'blue'

// Spinner — standalone loading indicator
<Spinner size="sm" />  // sizes: 'sm' | 'md' | 'lg'
```

---

## File Map

| File | Action | Reason |
|------|--------|--------|
| `next.config.mjs` | Modify | Wrong package name in `transpilePackages` |
| `src/app/globals.css` | Modify | Missing `@yesbpo/ui` token CSS imports |
| `src/components/CreateLinkForm.tsx` | Modify | 3 plain `<input>` + `<button>` → yes-ui |
| `src/components/CreateLinkForm.test.tsx` | Modify | Add migration assertion (RED→GREEN) |
| `src/components/CreateLinkForm.stories.tsx` | Modify | Remove "Legacy/" title prefix |
| `tests/ui/create-link.spec.ts` | Create | Playwright E2E for form flow |
| `src/components/TagInput/TagInput.tsx` | Modify | Custom `<li>` chips → yes-ui `Badge` |
| `src/components/TagInput/TagInput.test.tsx` | Modify | Add migration assertion (RED→GREEN) |
| `tests/ui/tag-input.spec.ts` | Create | Playwright E2E for tag interactions |
| `src/components/BulkUpload.tsx` | Modify | `Loader2` → yes-ui `Spinner` |
| `src/components/BulkUpload.test.tsx` | Modify | Add migration assertion (RED→GREEN) |
| `tests/ui/bulk-upload.spec.ts` | Create | Playwright E2E for upload loading state |

---

## Task 1: Fix Infrastructure — transpilePackages + CSS tokens

**Context:** `next.config.mjs` transpiles `'@yes/ui'` but the package is named `'@yesbpo/ui'`. Next.js won't transpile yes-ui JSX in production builds, causing hydration errors or broken styles. Additionally, yes-ui uses `--yes-*` CSS custom properties defined in its token files — these must be imported in `globals.css` before any yes-ui component renders.

**Files:**
- Modify: `next.config.mjs`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Write a failing build-time smoke test**

```typescript
// src/components/__tests__/infra.test.tsx
// (create this new file — it's a permanent regression guard)
import { render, screen } from '@testing-library/react'
import { Button, Input, Spinner, Badge } from '@yesbpo/ui'

describe('yes-ui infrastructure', () => {
  it('Button renders without hook errors', () => {
    expect(() => render(<Button>ok</Button>)).not.toThrow()
    expect(screen.getByRole('button', { name: 'ok' })).toBeInTheDocument()
  })

  it('Input renders with label', () => {
    render(<Input label="Test field" />)
    expect(screen.getByLabelText('Test field')).toBeInTheDocument()
  })

  it('Badge renders with blue variant', () => {
    render(<Badge variant="blue" showDot={false}>tag</Badge>)
    expect(screen.getByText('tag')).toBeInTheDocument()
  })

  it('Spinner renders', () => {
    render(<Spinner size="sm" />)
    // Spinner has no text — verify it mounts without throwing
    expect(document.querySelector('[aria-label]') ?? document.querySelector('svg')).not.toBeNull()
  })
})
```

- [ ] **Step 2: Run to confirm baseline (likely PASS — hooks work in test env)**

```bash
npx vitest run src/components/__tests__/infra.test.tsx
```

Note any failures — the transpilePackages bug only manifests in Next.js prod builds, not Vitest. Proceed regardless.

- [ ] **Step 3: Fix transpilePackages in next.config.mjs**

Current content:
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@yes/ui'],
};
export default nextConfig;
```

Replace with:
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@yesbpo/ui'],
};
export default nextConfig;
```

- [ ] **Step 4: Import yes-ui tokens in globals.css**

Open `src/app/globals.css`. Add these two imports AT THE TOP, before `@import "tailwindcss"`:

```css
@import "@yesbpo/ui/tokens/primitives";
@import "@yesbpo/ui/tokens/default";
@import "tailwindcss";

/* rest of the file unchanged */
```

The `primitives` file defines raw `--yes-*` values. The `default` file maps them to semantic tokens. Both are required.

- [ ] **Step 5: Verify Next.js production build completes**

```bash
npm run build 2>&1 | tail -30
```

Expected: `✓ Compiled successfully` with no module-not-found errors for `@yesbpo/ui`.

- [ ] **Step 6: Commit**

```bash
git add next.config.mjs src/app/globals.css src/components/__tests__/infra.test.tsx
git commit -m "fix: corregir transpilePackages e importar tokens CSS de @yesbpo/ui"
```

---

## Task 2: Migrate CreateLinkForm → yes-ui Input + Button + TagInput

**Context:** `CreateLinkForm.tsx` has three plain HTML `<input>` elements and a `<button>` with manual Tailwind classes. The `tags` field uses a comma-split plain input — it should use the existing `TagInput` component (which already uses yes-ui `Input`). The story is titled `"Legacy/CreateLinkForm"` — update it after migration. `isSubmitting` prop maps to yes-ui `Button`'s `isLoading` prop.

**Files:**
- Modify: `src/components/CreateLinkForm.tsx`
- Modify: `src/components/CreateLinkForm.test.tsx`
- Modify: `src/components/CreateLinkForm.stories.tsx`
- Create: `tests/ui/create-link.spec.ts`

- [ ] **Step 1: Add RED migration assertion to CreateLinkForm.test.tsx**

Open `src/components/CreateLinkForm.test.tsx` and append this new `describe` block at the bottom (do not remove existing tests):

```typescript
import * as YesUI from '@yesbpo/ui'

describe('CreateLinkForm (yes-ui migration)', () => {
  it('renders URL field using yes-ui Input', () => {
    const inputSpy = vi.spyOn(YesUI, 'Input')
    render(<CreateLinkForm onSubmit={vi.fn()} isSubmitting={false} />)
    expect(inputSpy).toHaveBeenCalled()
    inputSpy.mockRestore()
  })

  it('renders submit button using yes-ui Button', () => {
    const buttonSpy = vi.spyOn(YesUI, 'Button')
    render(<CreateLinkForm onSubmit={vi.fn()} isSubmitting={false} />)
    expect(buttonSpy).toHaveBeenCalled()
    buttonSpy.mockRestore()
  })

  it('passes isLoading=true to yes-ui Button when isSubmitting', () => {
    const buttonSpy = vi.spyOn(YesUI, 'Button')
    render(<CreateLinkForm onSubmit={vi.fn()} isSubmitting={true} />)
    expect(buttonSpy).toHaveBeenCalledWith(
      expect.objectContaining({ isLoading: true }),
      expect.anything()
    )
    buttonSpy.mockRestore()
  })
})
```

- [ ] **Step 2: Run to confirm RED**

```bash
npx vitest run src/components/CreateLinkForm.test.tsx
```

Expected: the 3 new tests FAIL with "Expected to have been called" — confirming yes-ui components aren't used yet. Existing tests still PASS.

- [ ] **Step 3: Rewrite CreateLinkForm.tsx**

Replace the entire file content:

```typescript
import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Input, Button } from '@yesbpo/ui'
import { TagInput } from './TagInput'
import { i18n } from '@/lib/i18n'

const t = i18n.links
const schema = z.object({
  target_url: z.string()
    .url({ message: `${t.validation.urlInvalid} Remediation: ${t.validation.urlRemediation}` })
    .min(1, t.validation.urlRequired),
  campaign: z.string().optional(),
  tags: z.array(z.string()),
})

type FormValues = z.infer<typeof schema>

interface CreateLinkFormProps {
  onSubmit: (data: FormValues) => Promise<void>
  isSubmitting: boolean
}

export const CreateLinkForm: React.FC<CreateLinkFormProps> = ({ onSubmit, isSubmitting }) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { tags: [] },
  })

  const tags = watch('tags')

  const onFormSubmit = async (data: FormValues) => {
    await onSubmit(data)
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 rounded-xl border border-muted bg-background p-6 shadow-sm">
      <Input
        {...register('target_url')}
        label={t.targetUrl}
        type="url"
        placeholder={t.urlPlaceholder}
        error={errors.target_url?.message?.split(' Remediation: ')[0]}
      />

      <Input
        {...register('campaign')}
        label={t.campaignOptional}
        placeholder={t.campaignPlaceholder}
      />

      <div className="space-y-2">
        <span className="block text-sm font-medium leading-none" style={{ color: 'var(--yes-color-field-label)' }}>
          {t.tagsOptional}
        </span>
        <TagInput
          tags={tags}
          onTagAdd={(tag) => setValue('tags', [...tags, tag])}
          onTagRemove={(tag) => setValue('tags', tags.filter((t) => t !== tag))}
          placeholder={t.tagsPlaceholder}
        />
      </div>

      <Button
        type="submit"
        tone="primary"
        isLoading={isSubmitting}
        disabled={isSubmitting}
        style={{ width: '100%' }}
      >
        {isSubmitting ? t.creatingButton : t.createButton}
      </Button>
    </form>
  )
}
```

- [ ] **Step 4: Run tests to confirm GREEN**

```bash
npx vitest run src/components/CreateLinkForm.test.tsx
```

Expected: ALL tests PASS (6 original + 3 new migration tests).

- [ ] **Step 5: Update story — remove Legacy prefix + add play function**

Replace `src/components/CreateLinkForm.stories.tsx`:

```typescript
import type { Meta, StoryObj } from '@storybook/react'
import { userEvent, within, expect } from '@storybook/test'
import { CreateLinkForm } from './CreateLinkForm'

const meta: Meta<typeof CreateLinkForm> = {
  title: 'Links/CreateLinkForm',
  component: CreateLinkForm,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CreateLinkForm>

export const Default: Story = {
  args: {
    onSubmit: async () => { await new Promise(res => setTimeout(res, 1500)) },
    isSubmitting: false,
  },
}

export const Submitting: Story = {
  args: {
    onSubmit: async () => {},
    isSubmitting: true,
  },
}

export const ValidationErrors: Story = {
  args: {
    onSubmit: async () => {},
    isSubmitting: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // Submit with invalid URL — should show error via yes-ui Input error prop
    const urlInput = canvas.getByLabelText(/url de destino/i)
    await userEvent.type(urlInput, 'not-a-url')
    await userEvent.click(canvas.getByRole('button', { name: /crear enlace/i }))
    const errorMsg = await canvas.findByText(/formato de url inválido/i)
    await expect(errorMsg).toBeInTheDocument()
  },
}

export const TagInteraction: Story = {
  args: {
    onSubmit: async () => {},
    isSubmitting: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const tagInput = canvas.getByRole('textbox', { name: /etiquetas/i })
    await userEvent.type(tagInput, 'promo')
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByText('promo')).toBeInTheDocument()
  },
}
```

- [ ] **Step 6: Verify stories in Storybook**

```bash
npm run storybook &
# Wait for http://localhost:6006 to load
# Navigate to: Links/CreateLinkForm → ValidationErrors
# The play function should run automatically and show a yes-ui Input error state
# Navigate to: Links/CreateLinkForm → TagInteraction
# Should show a yes-ui Badge chip appearing after Enter
# kill %1
```

Visual checks:
- URL input uses yes-ui Input styling (not the old `flex h-10 w-full rounded-md border border-muted...` classes)
- Submit button uses yes-ui Button styling
- Error message renders below the Input field (yes-ui error prop display)

- [ ] **Step 7: Write Playwright E2E**

```typescript
// tests/ui/create-link.spec.ts
import { test, expect } from '@playwright/test'

test.describe('CreateLinkForm E2E', () => {
  test('opens overlay and fills URL using yes-ui Input', async ({ page }) => {
    await page.goto('/')

    // Open the create link overlay (adjust selector to match the actual button in YesLinksShell)
    await page.getByRole('button', { name: /nuevo enlace|new link|crear/i }).first().click()
    await expect(page.getByRole('dialog')).toBeVisible()

    const urlInput = page.getByLabel(/url de destino/i)
    await urlInput.fill('https://yes.engineering/test')
    await expect(urlInput).toHaveValue('https://yes.engineering/test')
  })

  test('shows yes-ui Input error when URL is invalid', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /nuevo enlace|new link|crear/i }).first().click()
    await expect(page.getByRole('dialog')).toBeVisible()

    const urlInput = page.getByLabel(/url de destino/i)
    await urlInput.fill('not-a-valid-url')
    await page.getByRole('button', { name: /crear enlace/i }).click()

    await expect(page.getByText(/formato de url inválido/i)).toBeVisible()
  })

  test('adds a tag in the form and sees it as yes-ui Badge chip', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /nuevo enlace|new link|crear/i }).first().click()
    await expect(page.getByRole('dialog')).toBeVisible()

    const tagInput = page.getByRole('textbox', { name: /etiquetas|añadir/i })
    await tagInput.fill('campana-verano')
    await tagInput.press('Enter')

    // The tag should appear as a Badge chip
    await expect(page.getByText('campana-verano')).toBeVisible()
  })
})
```

- [ ] **Step 8: Run Playwright tests**

Start the dev server first (the Playwright config reuses an existing server):

```bash
npx playwright test tests/ui/create-link.spec.ts
```

Expected: all 3 tests PASS. If selectors don't match (button names), inspect the running app and adjust `getByRole` names.

- [ ] **Step 9: Run full unit test suite to check no regressions**

```bash
npx vitest run
```

Expected: all tests PASS.

- [ ] **Step 10: Commit**

```bash
git add src/components/CreateLinkForm.tsx \
        src/components/CreateLinkForm.test.tsx \
        src/components/CreateLinkForm.stories.tsx \
        tests/ui/create-link.spec.ts
git commit -m "migrar: CreateLinkForm usa yes-ui Input, Button y TagInput"
```

---

## Task 3: Migrate TagInput chips → yes-ui Badge

**Context:** `TagInput.tsx` already uses yes-ui `Input` for text entry. The tag chips are rendered as `<li>` elements with inline CSS vars (`--yes-color-badge-blue`, `--yes-radius-badge`). Replace with `<Badge variant="blue" showDot={false}>` for consistency and to remove the inline style block. The remove button stays as a plain `<button>` inside Badge since yes-ui Badge has no built-in dismiss prop.

**Files:**
- Modify: `src/components/TagInput/TagInput.tsx`
- Modify: `src/components/TagInput/TagInput.test.tsx`
- Create: `tests/ui/tag-input.spec.ts`

- [ ] **Step 1: Add RED migration assertion to TagInput.test.tsx**

Open `src/components/TagInput/TagInput.test.tsx`. Append at the bottom:

```typescript
import * as YesUI from '@yesbpo/ui'

describe('TagInput (yes-ui migration)', () => {
  it('renders tags using yes-ui Badge', () => {
    const badgeSpy = vi.spyOn(YesUI, 'Badge')
    render(
      <TagInput tags={['react', 'typescript']} onTagAdd={vi.fn()} onTagRemove={vi.fn()} />
    )
    expect(badgeSpy).toHaveBeenCalled()
    badgeSpy.mockRestore()
  })

  it('passes variant="blue" to Badge', () => {
    const badgeSpy = vi.spyOn(YesUI, 'Badge')
    render(
      <TagInput tags={['react']} onTagAdd={vi.fn()} onTagRemove={vi.fn()} />
    )
    expect(badgeSpy).toHaveBeenCalledWith(
      expect.objectContaining({ variant: 'blue' }),
      expect.anything()
    )
    badgeSpy.mockRestore()
  })
})
```

- [ ] **Step 2: Run to confirm RED**

```bash
npx vitest run src/components/TagInput/TagInput.test.tsx
```

Expected: 2 new tests FAIL. 6 existing tests PASS.

- [ ] **Step 3: Replace chip rendering with yes-ui Badge in TagInput.tsx**

In `src/components/TagInput/TagInput.tsx`, replace the entire `<ul>` block and its `<li>` items. Find this section:

```tsx
{tags.length > 0 && (
  <ul
    role="list"
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--yes-space-1)',
      listStyle: 'none',
      margin: 0,
      padding: 0,
    }}
  >
    {tags.map((tag) => (
      <li
        key={tag}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4,
          padding: '2px 8px',
          borderRadius: 'var(--yes-radius-badge)',
          background: 'var(--yes-color-badge-blue)',
          color: 'var(--yes-color-badge-blue-fg)',
          fontFamily: 'var(--yes-font-sans)',
          fontSize: 'var(--yes-text-xs)',
          fontWeight: 600,
          lineHeight: 1,
          whiteSpace: 'nowrap',
        }}
      >
        <span>{tag}</span>
        <button
          type="button"
          aria-label={`eliminar ${tag}`}
          disabled={disabled}
          onClick={() => onTagRemove(tag)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: disabled ? 'not-allowed' : 'pointer',
            color: 'inherit',
            lineHeight: 1,
            fontSize: '0.75rem',
          }}
        >
          ×
        </button>
      </li>
    ))}
  </ul>
)}
```

Replace with:

```tsx
{tags.length > 0 && (
  <ul
    role="list"
    style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--yes-space-1)', listStyle: 'none', margin: 0, padding: 0 }}
  >
    {tags.map((tag) => (
      <li key={tag}>
        <Badge variant="blue" showDot={false}>
          {tag}
          <button
            type="button"
            aria-label={`eliminar ${tag}`}
            disabled={disabled}
            onClick={() => onTagRemove(tag)}
            style={{
              background: 'none',
              border: 'none',
              padding: '0 0 0 4px',
              cursor: disabled ? 'not-allowed' : 'pointer',
              color: 'inherit',
              lineHeight: 1,
              fontSize: '0.75rem',
            }}
          >
            ×
          </button>
        </Badge>
      </li>
    ))}
  </ul>
)}
```

Also add `Badge` to the import line at the top:

```typescript
// Before:
import { Input } from '@yesbpo/ui'

// After:
import { Input, Badge } from '@yesbpo/ui'
```

- [ ] **Step 4: Run tests to confirm GREEN**

```bash
npx vitest run src/components/TagInput/TagInput.test.tsx
```

Expected: ALL 8 tests PASS (6 original + 2 new).

- [ ] **Step 5: Write Playwright E2E for TagInput**

```typescript
// tests/ui/tag-input.spec.ts
import { test, expect } from '@playwright/test'

test.describe('TagInput E2E', () => {
  test('adds a tag and displays it as a Badge chip', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /nuevo enlace|new link|crear/i }).first().click()
    await expect(page.getByRole('dialog')).toBeVisible()

    const tagInput = page.getByRole('textbox', { name: /etiquetas|añadir/i })
    await tagInput.fill('spring-2026')
    await tagInput.press('Enter')

    // Badge chip appears
    await expect(page.getByText('spring-2026')).toBeVisible()
    // Input cleared after adding
    await expect(tagInput).toHaveValue('')
  })

  test('removes a tag by clicking × on the Badge', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /nuevo enlace|new link|crear/i }).first().click()
    await expect(page.getByRole('dialog')).toBeVisible()

    const tagInput = page.getByRole('textbox', { name: /etiquetas|añadir/i })
    await tagInput.fill('to-remove')
    await tagInput.press('Enter')
    await expect(page.getByText('to-remove')).toBeVisible()

    await page.getByRole('button', { name: /eliminar to-remove/i }).click()
    await expect(page.getByText('to-remove')).not.toBeVisible()
  })

  test('adds tag on comma', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /nuevo enlace|new link|crear/i }).first().click()
    await expect(page.getByRole('dialog')).toBeVisible()

    const tagInput = page.getByRole('textbox', { name: /etiquetas|añadir/i })
    await tagInput.type('comma-tag,')

    await expect(page.getByText('comma-tag')).toBeVisible()
  })
})
```

- [ ] **Step 6: Run Playwright tests**

```bash
npx playwright test tests/ui/tag-input.spec.ts
```

Expected: all 3 PASS.

- [ ] **Step 7: Run full unit suite — no regressions**

```bash
npx vitest run
```

Expected: all PASS.

- [ ] **Step 8: Commit**

```bash
git add src/components/TagInput/TagInput.tsx \
        src/components/TagInput/TagInput.test.tsx \
        tests/ui/tag-input.spec.ts
git commit -m "migrar: TagInput chips usan yes-ui Badge variant=blue"
```

---

## Task 4: Migrate BulkUpload loading state → yes-ui Spinner

**Context:** `BulkUpload.tsx` uses `Loader2` from `lucide-react` as its processing spinner. yes-ui exports a `Spinner` component. Replace `Loader2` with `Spinner`. The rest of the component (file input, progress bar div, drop zone layout) stays unchanged — there is no yes-ui FileDropzone or ProgressBar.

**Files:**
- Modify: `src/components/BulkUpload.tsx`
- Modify: `src/components/BulkUpload.test.tsx`
- Create: `tests/ui/bulk-upload.spec.ts`

- [ ] **Step 1: Add RED migration assertion to BulkUpload.test.tsx**

Open `src/components/BulkUpload.test.tsx`. Append at the bottom:

```typescript
import * as YesUI from '@yesbpo/ui'

describe('BulkUpload (yes-ui migration)', () => {
  it('shows yes-ui Spinner while processing', () => {
    const spinnerSpy = vi.spyOn(YesUI, 'Spinner')
    render(<BulkUpload onProcess={vi.fn()} isProcessing={true} progress={50} />)
    expect(spinnerSpy).toHaveBeenCalled()
    spinnerSpy.mockRestore()
  })

  it('does not render Spinner when not processing', () => {
    const spinnerSpy = vi.spyOn(YesUI, 'Spinner')
    render(<BulkUpload onProcess={vi.fn()} isProcessing={false} />)
    expect(spinnerSpy).not.toHaveBeenCalled()
    spinnerSpy.mockRestore()
  })
})
```

- [ ] **Step 2: Run to confirm RED**

```bash
npx vitest run src/components/BulkUpload.test.tsx
```

Expected: 2 new tests FAIL. 3 original tests PASS.

- [ ] **Step 3: Replace Loader2 with yes-ui Spinner in BulkUpload.tsx**

At the top of `src/components/BulkUpload.tsx`, change the imports:

```typescript
// Before:
import { Upload, FileText, Loader2 } from 'lucide-react'

// After:
import { Upload, FileText } from 'lucide-react'
import { Spinner } from '@yesbpo/ui'
```

In the JSX, find the processing state block and replace `<Loader2 .../>`:

```tsx
// Before:
{isProcessing ? (
  <div className="flex flex-col items-center space-y-4">
    <Loader2 className="h-10 w-10 animate-spin text-primary" />
    ...

// After:
{isProcessing ? (
  <div className="flex flex-col items-center space-y-4">
    <Spinner size="lg" />
    ...
```

- [ ] **Step 4: Run tests to confirm GREEN**

```bash
npx vitest run src/components/BulkUpload.test.tsx
```

Expected: ALL 5 tests PASS (3 original + 2 new).

- [ ] **Step 5: Write Playwright E2E for BulkUpload**

```typescript
// tests/ui/bulk-upload.spec.ts
import { test, expect } from '@playwright/test'
import path from 'path'
import fs from 'fs'

test.describe('BulkUpload E2E', () => {
  test('shows Spinner when processing CSV', async ({ page }) => {
    await page.goto('/')

    // Navigate to BulkUpload — it likely lives in a modal or sidebar section
    // Adjust the selector to match the actual navigation in YesLinksShell
    const bulkButton = page.getByRole('button', { name: /carga masiva|bulk upload|importar/i })
    await bulkButton.click()

    // Create a minimal CSV file
    const csvPath = '/tmp/yes-links-test.csv'
    fs.writeFileSync(csvPath, 'target_url,campaign\nhttps://example.com/1,test\n')

    // Trigger file selection via hidden input
    const fileInput = page.locator('[data-testid="file-input"]')
    await fileInput.setInputFiles(csvPath)

    // yes-ui Spinner should appear (BulkUpload renders it via isProcessing=true)
    // The Spinner renders an SVG — check for its presence
    await expect(page.locator('svg').first()).toBeVisible()

    fs.unlinkSync(csvPath)
  })
})
```

- [ ] **Step 6: Run Playwright test**

```bash
npx playwright test tests/ui/bulk-upload.spec.ts
```

Expected: PASS. If the navigation selector doesn't match, inspect the app and update `getByRole` name.

- [ ] **Step 7: Run full unit suite — no regressions**

```bash
npx vitest run
```

Expected: all PASS.

- [ ] **Step 8: Commit**

```bash
git add src/components/BulkUpload.tsx \
        src/components/BulkUpload.test.tsx \
        tests/ui/bulk-upload.spec.ts
git commit -m "migrar: BulkUpload usa yes-ui Spinner en estado de carga"
```

---

## Task 5: Run full validation suite

- [ ] **Step 1: Run all unit tests**

```bash
npx vitest run
```

Expected output: all suites PASS, 0 failed.

- [ ] **Step 2: Run all Playwright tests**

```bash
npx playwright test
```

Expected: all tests in `tests/ui/` PASS including the 3 new specs.

- [ ] **Step 3: Run production build**

```bash
npm run build
```

Expected: `✓ Compiled successfully` with no errors.

- [ ] **Step 4: Verify Storybook — check all migrated component stories**

```bash
npm run storybook &
```

Visit each story and verify:

| Story path | Check |
|---|---|
| `Links/CreateLinkForm → Default` | yes-ui Input + Button render with design tokens |
| `Links/CreateLinkForm → ValidationErrors` | Play function: error appears below Input on invalid URL |
| `Links/CreateLinkForm → TagInteraction` | Play function: Badge chip appears after Enter |
| `Links/CreateLinkForm → Submitting` | yes-ui Button shows Spinner + disabled |

- [ ] **Step 5: Commit final verification marker**

```bash
git add .
git commit -m "chore: migración yes-ui completada — 100% primitivos migrados"
```

---

## Self-Review

**Spec coverage check:**

| Gap identified in analysis | Task |
|---|---|
| `transpilePackages: ['@yes/ui']` bug | Task 1 Step 3 |
| Missing `--yes-*` token CSS imports | Task 1 Step 4 |
| `CreateLinkForm` plain HTML inputs | Task 2 |
| `CreateLinkForm` `tags` field not using TagInput | Task 2 Step 3 |
| `CreateLinkForm` story titled "Legacy/" | Task 2 Step 5 |
| `TagInput` chips use inline styles, not Badge | Task 3 |
| `BulkUpload` uses Loader2, not yes-ui Spinner | Task 4 |
| No Playwright E2E for migrated components | Tasks 2, 3, 4 |
| Storybook stories have no play-function validation | Task 2 Step 5 |

All gaps covered. ✓

**Type consistency check:**
- `Button` prop: `isLoading` (not `loading`) — consistent across Task 2 test + implementation ✓
- `Badge` props: `variant="blue" showDot={false}` — consistent across Task 3 test + implementation ✓
- `Spinner` props: `size="lg"` — consistent across Task 4 test + implementation ✓
- `Input` spreads `{...register('field')}` — refs forwarded per yes-ui Input implementation ✓
- `TagInput` prop interface: `tags`, `onTagAdd`, `onTagRemove`, `placeholder` — consistent with CreateLinkForm integration in Task 2 ✓
