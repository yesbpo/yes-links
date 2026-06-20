/**
 * Injects granular theme tokens into the target element as CSS variables.
 * Designed for symmetry, minimalism, and extensible presets.
 *
 * All custom properties use the `--yl-` namespace (yl = yes-links) to avoid
 * collision with `@yes/ui` tokens which use sub-namespaces like
 * `--yes-color-*`, `--yes-font-*`, etc. (those belong to @yes/ui).
 */
export const injectTheme = (theme: any, target?: HTMLElement | null) => {
  if (!theme) return

  const resolvedTarget = target ?? (
    typeof document !== 'undefined'
      ? (document.querySelector('.yes-link-root') as HTMLElement | null) ?? document.documentElement
      : null
  )

  if (!resolvedTarget) return

  const setVar = (key: string, value: string) => resolvedTarget.style.setProperty(key, value)

  // 1. Core Colors Mapping (Tailwind 4 Bridge)
  if (theme.colors) {
    const c = theme.colors
    if (c.primary) setVar('--yl-primary', c.primary)
    if (c.primaryForeground) setVar('--yl-primary-foreground', c.primaryForeground)
    if (c.secondary) setVar('--yl-secondary', c.secondary)
    if (c.secondaryForeground) setVar('--yl-secondary-foreground', c.secondaryForeground)
    if (c.background) {
      setVar('--background', c.background)
      setVar('--yl-background', c.background)
    }
    if (c.foreground) {
      setVar('--foreground', c.foreground)
      setVar('--yl-foreground', c.foreground)
    }
    if (c.muted) setVar('--yl-muted', c.muted)
    if (c.mutedForeground) setVar('--yl-muted-foreground', c.mutedForeground)
    if (c.accent) setVar('--yl-accent', c.accent)
    if (c.accentForeground) setVar('--yl-accent-foreground', c.accentForeground)
    if (c.destructive) setVar('--yl-destructive', c.destructive)
    if (c.warning) setVar('--yl-warning', c.warning)
    if (c.info) setVar('--yl-info', c.info)
    if (c.border) setVar('--yl-border', c.border)
  }

  // 2. Geometry & Spacing (Symmetry Rule)
  if (theme.radius) setVar('--yl-radius', theme.radius)

  if (theme.spacing) {
    const s = theme.spacing
    if (s.unit) setVar('--yl-spacing-unit', s.unit)
    if (s.container) setVar('--yl-spacing-container', s.container)
  }

  // 3. Typography (Corporate Feel)
  if (theme.typography) {
    const t = theme.typography
    if (t.sans) setVar('--font-yl-sans', t.sans)
    if (t.baseSize) setVar('--yl-font-size-base', t.baseSize)
    if (t.headingWeight) setVar('--yl-font-weight-bold', t.headingWeight)
  }
}
