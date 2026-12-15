import { useSyncExternalStore } from 'react'

export type SwUpdateStatus =
  | 'idle'
  | 'checking'
  | 'up-to-date'
  | 'update-available'
  | 'restarting'
  | 'offline'
  | 'unsupported'
  | 'error'

export interface SwUpdateSnapshot {
  status: SwUpdateStatus
  updateAvailable: boolean
  lastCheckedAt: number | null
}

export interface SwEnvironment {
  serviceWorker?: ServiceWorkerContainer
  isOnline: () => boolean
  isVisible: () => boolean
  reload: () => void
  now: () => number
  addWindowListener: (type: 'focus' | 'online', listener: () => void) => void
  removeWindowListener: (type: 'focus' | 'online', listener: () => void) => void
  addDocumentListener: (type: 'visibilitychange', listener: () => void) => void
  removeDocumentListener: (type: 'visibilitychange', listener: () => void) => void
}

const FOREGROUND_CHECK_COOLDOWN_MS = 60_000

function defaultEnv(): SwEnvironment {
  return {
    serviceWorker: typeof navigator !== 'undefined' && 'serviceWorker' in navigator ? navigator.serviceWorker : undefined,
    isOnline: () => (typeof navigator === 'undefined' ? true : navigator.onLine !== false),
    isVisible: () => (typeof document === 'undefined' ? true : document.visibilityState === 'visible'),
    reload: () => {
      if (typeof window !== 'undefined') window.location.reload()
    },
    now: () => Date.now(),
    addWindowListener: (type, listener) => {
      if (typeof window !== 'undefined') window.addEventListener(type, listener)
    },
    removeWindowListener: (type, listener) => {
      if (typeof window !== 'undefined') window.removeEventListener(type, listener)
    },
    addDocumentListener: (type, listener) => {
      if (typeof document !== 'undefined') document.addEventListener(type, listener)
    },
    removeDocumentListener: (type, listener) => {
      if (typeof document !== 'undefined') document.removeEventListener(type, listener)
    },
  }
}

function waitForWorkerSettled(worker: ServiceWorker, timeoutMs = 4000): Promise<void> {
  if (worker.state === 'installed' || worker.state === 'activated' || worker.state === 'redundant') {
    return Promise.resolve()
  }
  return new Promise((resolve) => {
    let settled = false
    const done = () => {
      if (settled) return
      settled = true
      worker.removeEventListener('statechange', onStateChange)
      clearTimeout(timer)
      resolve()
    }
    const onStateChange = () => {
      if (worker.state === 'installed' || worker.state === 'activated' || worker.state === 'redundant') {
        done()
      }
    }
    const timer = setTimeout(done, timeoutMs)
    worker.addEventListener('statechange', onStateChange)
  })
}

export function createSwUpdateController(env: SwEnvironment = defaultEnv()) {
  let snapshot: SwUpdateSnapshot = {
    status: env.serviceWorker ? 'idle' : 'unsupported',
    updateAvailable: false,
    lastCheckedAt: null,
  }
  const listeners = new Set<() => void>()
  let initialized = false
  let registration: ServiceWorkerRegistration | null = null
  let registrationPromise: Promise<ServiceWorkerRegistration | null> | null = null
  let checkPromise: Promise<void> | null = null
  let hadController = Boolean(env.serviceWorker?.controller)
  let updateRequested = false
  let reloading = false
  let controllerChangedPendingReload = false
  let lastForegroundCheckAt = 0
  const trackedInstalling = new WeakSet<ServiceWorker>()

  function emit(next: Partial<SwUpdateSnapshot>) {
    const merged: SwUpdateSnapshot = { ...snapshot, ...next }
    if (
      merged.status === snapshot.status &&
      merged.updateAvailable === snapshot.updateAvailable &&
      merged.lastCheckedAt === snapshot.lastCheckedAt
    ) {
      return
    }
    snapshot = merged
    for (const listener of listeners) listener()
  }

  function markUpdateAvailable() {
    emit({ status: 'update-available', updateAvailable: true })
  }

  function watchInstallingWorker(worker: ServiceWorker | null) {
    if (!worker || trackedInstalling.has(worker)) return
    trackedInstalling.add(worker)
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed' && (env.serviceWorker?.controller || registration?.active)) {
        markUpdateAvailable()
      }
    })
  }

  function attachRegistration(reg: ServiceWorkerRegistration) {
    registration = reg
    if (reg.waiting) {
      markUpdateAvailable()
    }
    if (reg.installing) {
      watchInstallingWorker(reg.installing)
    }
    reg.addEventListener('updatefound', () => {
      watchInstallingWorker(reg.installing)
    })
  }

  function ensureRegistered(): Promise<ServiceWorkerRegistration | null> {
    if (!env.serviceWorker) return Promise.resolve(null)
    if (registration) return Promise.resolve(registration)
    if (registrationPromise) return registrationPromise
    registrationPromise = env.serviceWorker
      .register('./sw.js', { scope: './' })
      .then((reg) => {
        attachRegistration(reg)
        return reg
      })
      .catch(() => {
        registrationPromise = null
        return null
      })
    return registrationPromise
  }

  const onControllerChange = () => {
    if (reloading) return
    if (updateRequested) {
      reloading = true
      env.reload()
      return
    }
    // Guard first install: if no controller existed before, do not treat activation as an update.
    if (!hadController) {
      hadController = true
      return
    }
    // Another tab or a migrating autoUpdate worker took control; let the user restart safely.
    controllerChangedPendingReload = true
    markUpdateAvailable()
  }

  const onForeground = () => {
    if (!env.isVisible() || !env.isOnline()) return
    const now = env.now()
    if (now - lastForegroundCheckAt < FOREGROUND_CHECK_COOLDOWN_MS) return
    lastForegroundCheckAt = now
    void checkForUpdate(false)
  }

  function init() {
    if (initialized || !env.serviceWorker) return
    initialized = true
    hadController = Boolean(env.serviceWorker.controller)
    env.serviceWorker.addEventListener('controllerchange', onControllerChange)
    env.addWindowListener('focus', onForeground)
    env.addWindowListener('online', onForeground)
    env.addDocumentListener('visibilitychange', onForeground)
    void ensureRegistered()
  }

  function destroy() {
    if (!initialized || !env.serviceWorker) return
    initialized = false
    env.serviceWorker.removeEventListener('controllerchange', onControllerChange)
    env.removeWindowListener('focus', onForeground)
    env.removeWindowListener('online', onForeground)
    env.removeDocumentListener('visibilitychange', onForeground)
  }

  async function checkForUpdate(manual = true): Promise<void> {
    if (!env.serviceWorker) {
      emit({ status: 'unsupported' })
      return
    }
    if (snapshot.updateAvailable) {
      emit({ status: 'update-available' })
      return
    }
    if (!env.isOnline()) {
      if (manual) emit({ status: 'offline' })
      return
    }
    if (checkPromise) return checkPromise

    if (manual) emit({ status: 'checking' })
    checkPromise = (async () => {
      try {
        const reg = await ensureRegistered()
        if (!reg) {
          if (manual) emit({ status: env.isOnline() ? 'error' : 'offline' })
          return
        }
        await reg.update()
        if (reg.installing) {
          await waitForWorkerSettled(reg.installing)
        }
        const checkedAt = env.now()
        if (reg.waiting || controllerChangedPendingReload || snapshot.updateAvailable) {
          emit({ status: 'update-available', updateAvailable: true, lastCheckedAt: checkedAt })
        } else if (manual) {
          emit({ status: 'up-to-date', lastCheckedAt: checkedAt })
        } else {
          emit({ lastCheckedAt: checkedAt })
        }
      } catch {
        if (manual) {
          emit({ status: env.isOnline() ? 'error' : 'offline' })
        }
      } finally {
        checkPromise = null
      }
    })()

    return checkPromise
  }

  function applyUpdate() {
    if (reloading) return
    const waiting = registration?.waiting
    if (waiting) {
      updateRequested = true
      emit({ status: 'restarting' })
      waiting.addEventListener('statechange', () => {
        if (waiting.state === 'activated' && !reloading) {
          reloading = true
          env.reload()
        }
      })
      waiting.postMessage({ type: 'SKIP_WAITING' })
      return
    }
    if (controllerChangedPendingReload || snapshot.updateAvailable) {
      reloading = true
      emit({ status: 'restarting' })
      env.reload()
    }
  }

  function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }

  function getSnapshot() {
    return snapshot
  }

  return {
    init,
    destroy,
    checkForUpdate,
    applyUpdate,
    subscribe,
    getSnapshot,
  }
}

export const swUpdater = createSwUpdateController()

export function useSwUpdate(): SwUpdateSnapshot {
  return useSyncExternalStore(swUpdater.subscribe, swUpdater.getSnapshot, swUpdater.getSnapshot)
}
