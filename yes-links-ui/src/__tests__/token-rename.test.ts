import { readFileSync, readdirSync } from 'fs'
import { join, extname } from 'path'
import { describe, it, expect } from 'vitest'

const SRC_DIR = join(process.cwd(), 'src')
const GLOBALS_CSS = join(SRC_DIR, 'app', 'globals.css')

/**
 * Recursively collect all .tsx, .ts, .css files under a directory.
 */
function getAllSourceFiles(dir: string): string[] {
  const results: string[] = []
  const entries = readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...getAllSourceFiles(fullPath))
    } else if (['.tsx', '.ts', '.css'].includes(extname(entry.name))) {
      results.push(fullPath)
    }
  }
  return results
}

describe('CSS token namespace — --yes-* → --yl-* rename', () => {
  it('no --yes- vars remain defined in globals.css under .yes-link-root', () => {
    const css = readFileSync(GLOBALS_CSS, 'utf8')
    // After rename, no --yes- property definitions should exist
    const yesVarDefs = css.match(/--yes-[a-z]/g)
    expect(yesVarDefs).toBeNull()
  })

  it('brand primary color is the correct YES BPO blue (#2B52A0)', () => {
    const css = readFileSync(GLOBALS_CSS, 'utf8')
    expect(css).toContain('#2B52A0')
    // Old indigo colour must be gone
    expect(css).not.toContain('#4f46e5')
  })

  it('all --yl- vars used in components are defined in globals.css', () => {
    const css = readFileSync(GLOBALS_CSS, 'utf8')

    // Collect all --yl-xxx names defined in globals.css
    const defined = new Set<string>()
    const defineMatches = css.matchAll(/--yl-[\w-]+\s*:/g)
    for (const m of defineMatches) {
      defined.add(m[0].replace(/\s*:$/, '').trim())
    }

    // Collect all var(--yl-xxx) references from every source file
    const sourceFiles = getAllSourceFiles(SRC_DIR)
    const missing: string[] = []

    for (const file of sourceFiles) {
      // Skip the test files themselves and globals.css
      if (file.endsWith('.test.ts') || file.endsWith('.test.tsx') || file === GLOBALS_CSS) {
        continue
      }
      const content = readFileSync(file, 'utf8')
      const refs = content.matchAll(/var\(--yl-([\w-]+)\)/g)
      for (const ref of refs) {
        const varName = `--yl-${ref[1]}`
        if (!defined.has(varName)) {
          missing.push(`${varName} (in ${file.replace(SRC_DIR, 'src')})`)
        }
      }
    }

    expect(missing).toEqual([])
  })

  it('no --yes- var() references remain in component source files', () => {
    const sourceFiles = getAllSourceFiles(SRC_DIR)
    const violations: string[] = []

    for (const file of sourceFiles) {
      // Only check non-test source files (not globals.css either)
      if (file.endsWith('.test.ts') || file.endsWith('.test.tsx') || file === GLOBALS_CSS) {
        continue
      }
      const content = readFileSync(file, 'utf8')
      // @yes/ui tokens are sub-namespaced (e.g. --yes-color-*, --yes-space-*, --yes-radius-*).
      // Only flag bare --yes- vars that are NOT standard @yes/ui sub-namespaced tokens
      // (those were the old yes-links-ui local vars that should have been renamed to --yl-*).
      const YES_UI_SUB_NAMESPACES = [
        '--yes-color-', '--yes-space-', '--yes-radius-', '--yes-font-',
        '--yes-text-', '--yes-weight-', '--yes-size-', '--yes-shadow-',
        '--yes-leading-', '--yes-tracking-', '--yes-duration-', '--yes-ease-',
        '--yes-z-', '--yes-primitive-',
      ]
      const matches = content.match(/(?:var\(|setVar\()['"]?--yes-[a-z][\w-]*/g)
      if (matches) {
        for (const m of matches) {
          const varRef = m.replace(/^(?:var\(|setVar\()['"]?/, '')
          // Allow @yes/ui sub-namespaced tokens — only flag old bare local vars
          const isYesUIToken = YES_UI_SUB_NAMESPACES.some(ns => varRef.startsWith(ns))
          if (!isYesUIToken) {
            violations.push(`${m.replace(/^['"]/, '')} (in ${file.replace(SRC_DIR, 'src')})`)
          }
        }
      }
    }

    expect(violations).toEqual([])
  })
})
