import { describe, it, expect, vi, afterEach } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import BrokenClock from '../components/BrokenClock.vue'
import FixedClock from '../components/FixedClock.vue'
import { formatClock } from '../utils/formatClock'

async function ssr(component: any, props: Record<string, unknown> = {}) {
  return renderToString(createSSRApp(component, props))
}

afterEach(() => vi.useRealTimers())

describe('formatClock', () => {
  it('is deterministic for a given timestamp', () => {
    const ts = Date.UTC(2026, 0, 1, 9, 5, 7)
    expect(formatClock(ts)).toBe('09:05:07 UTC')
    expect(formatClock(ts)).toBe(formatClock(ts))
  })
})

describe('hydration safety', () => {
  it('BrokenClock renders different HTML when the time differs (the bug)', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-01-01T09:00:00Z'))
    const server = await ssr(BrokenClock)
    vi.setSystemTime(new Date('2026-01-01T09:00:05Z'))
    const client = await ssr(BrokenClock)
    expect(server).not.toBe(client)
  })

  it('FixedClock renders identical HTML for the same initial value (the fix)', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-01-01T09:00:00Z'))
    const initial = Date.now()
    const server = await ssr(FixedClock, { initial })
    vi.setSystemTime(new Date('2026-01-01T09:00:05Z'))
    const client = await ssr(FixedClock, { initial })
    expect(server).toBe(client)
    expect(server).toContain('09:00:00 UTC')
  })
})
