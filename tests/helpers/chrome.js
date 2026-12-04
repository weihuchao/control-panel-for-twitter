import { vi } from 'vitest'

function createEvent() {
  const listeners = []
  return {
    addListener: vi.fn((listener) => listeners.push(listener)),
    listeners,
  }
}

function getStoredValues(storage, keys) {
  if (keys == null) return structuredClone(storage)

  if (typeof keys == 'string') {
    return Object.hasOwn(storage, keys) ? { [keys]: structuredClone(storage[keys]) } : {}
  }

  if (Array.isArray(keys)) {
    return Object.fromEntries(
      keys
        .filter((key) => Object.hasOwn(storage, key))
        .map((key) => [key, structuredClone(storage[key])]),
    )
  }

  return Object.fromEntries(
    Object.entries(keys).map(([key, defaultValue]) => [
      key,
      Object.hasOwn(storage, key) ? structuredClone(storage[key]) : structuredClone(defaultValue),
    ]),
  )
}

function createStorageArea(storage) {
  return {
    get: vi.fn((keys, callback) => callback(getStoredValues(storage, keys))),
    remove: vi.fn((keys, callback) => {
      const keyList = Array.isArray(keys) ? keys : [keys]
      for (const key of keyList) delete storage[key]
      callback()
    }),
    set: vi.fn((values, callback) => {
      Object.assign(storage, structuredClone(values))
      callback()
    }),
  }
}

/**
 * Creates the subset of the Chrome extension API used by the tested modules.
 * @param {{storage?: Record<string, any>}} [initial]
 */
export function createChromeMock(initial = {}) {
  const storageData = structuredClone(initial.storage ?? {})
  const storageChangedEvent = createEvent()

  const chromeMock = {
    runtime: {
      lastError: undefined,
    },
    storage: {
      local: createStorageArea(storageData),
      onChanged: storageChangedEvent,
    },
  }

  return {
    chrome: chromeMock,
    storage: storageData,
  }
}
