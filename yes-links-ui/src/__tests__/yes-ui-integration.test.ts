/**
 * Integration smoke test — verifies @yes/ui resolves and exports a usable Button component.
 * If this test passes, pnpm file: link and transpilePackages wiring are correct.
 */
import { describe, it, expect } from 'vitest'
import { Button } from '@yesbpo/ui'

describe('@yes/ui integration', () => {
  it('Button is a React component (function)', () => {
    expect(typeof Button).toBe('function')
  })
})
