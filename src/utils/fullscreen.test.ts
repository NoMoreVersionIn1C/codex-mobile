import { describe, expect, it, vi } from 'vitest'
import { isFullscreenActive, isFullscreenSupported, toggleFullscreen } from './fullscreen'

describe('fullscreen utilities', () => {
  it('detects support when the target can request fullscreen', () => {
    const doc = {
      fullscreenElement: null,
      documentElement: {
        requestFullscreen: vi.fn(),
      },
    }

    expect(isFullscreenSupported(doc)).toBe(true)
  })

  it('detects active fullscreen state', () => {
    const fullscreenElement = {
      requestFullscreen: vi.fn(),
    }
    const doc = {
      fullscreenElement,
      documentElement: fullscreenElement,
    }

    expect(isFullscreenActive(doc)).toBe(true)
  })

  it('enters fullscreen when supported and currently windowed', async () => {
    const requestFullscreen = vi.fn().mockResolvedValue(undefined)
    const doc = {
      fullscreenElement: null,
      documentElement: {
        requestFullscreen,
      },
    }

    await expect(toggleFullscreen(doc.documentElement, doc)).resolves.toBe('entered')
    expect(requestFullscreen).toHaveBeenCalledOnce()
  })

  it('exits fullscreen when already active', async () => {
    const exitFullscreen = vi.fn().mockResolvedValue(undefined)
    const doc = {
      fullscreenElement: {
        requestFullscreen: vi.fn(),
      },
      documentElement: {
        requestFullscreen: vi.fn(),
      },
      exitFullscreen,
    }

    await expect(toggleFullscreen(doc.documentElement, doc)).resolves.toBe('exited')
    expect(exitFullscreen).toHaveBeenCalledOnce()
  })

  it('reports unsupported when the browser cannot request fullscreen', async () => {
    const doc = {
      fullscreenElement: null,
      documentElement: {},
    }

    expect(isFullscreenSupported(doc)).toBe(false)
    await expect(toggleFullscreen(doc.documentElement, doc)).resolves.toBe('unsupported')
  })
})
