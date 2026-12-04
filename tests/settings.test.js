import { beforeEach, describe, expect, test, vi } from 'vitest'

import { setSettings } from '../settings.js'
import { createChromeMock } from './helpers/chrome.js'

let browser

function loadStorage(storage = {}) {
  browser = createChromeMock({ storage })
  vi.stubGlobal('chrome', browser.chrome)
}

describe('setSettings', () => {
  beforeEach(() => loadStorage())

  test('merges changes into the stored settings', async () => {
    loadStorage({ settings: { hideAdsNav: true } })

    await setSettings({ hideAdsNav: false, hideViews: false })

    expect(browser.storage.settings).toEqual({
      hideAdsNav: false,
      hideViews: false,
    })
  })

  test('starts from an empty settings object when nothing is stored', async () => {
    await setSettings({ hideAdsNav: false })

    expect(browser.storage.settings).toEqual({ hideAdsNav: false })
  })
})
