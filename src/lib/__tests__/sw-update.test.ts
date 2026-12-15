import { describe, expect, it, vi } from 'vitest'
import { createSwUpdateController, type SwEnvironment } from '../sw-update'

function createMockServiceWorkerEnv(options?: { hasController?: boolean; online?: boolean }) {
  const swListeners = new Map<string, Set<() => void>>()
  const regListeners = new Map<string, Set<() => void>>()
  const windowListeners = new Map<string, Set<() => void>>()
  const docListeners = new Map<string, Set<() => void>>()

  let online = options?.online ?? true
  let visible = true
  let currentTime = 100_000
  const reload = vi.fn()

  const waitingWorker = {
    state: 'installed' as ServiceWorkerState,
    postMessage: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  } as unknown as ServiceWorker

  const reg = {
    waiting: null as ServiceWorker | null,
    installing: null as ServiceWorker | null,
    update: vi.fn(async () => {}),
    addEventListener: vi.fn((type: string, fn: () => void) => {
      if (!regListeners.has(type)) regListeners.set(type, new Set())
      regListeners.get(type)!.add(fn)
    }),
  } as unknown as ServiceWorkerRegistration

  const swContainer = {
    controller: options?.hasController ? ({} as ServiceWorker) : null,
    register: vi.fn(async () => reg),
    addEventListener: vi.fn((type: string, fn: () => void) => {
      if (!swListeners.has(type)) swListeners.set(type, new Set())
      swListeners.get(type)!.add(fn)
    }),
    removeEventListener: vi.fn((type: string, fn: () => void) => {
      swListeners.get(type)?.delete(fn)
    }),
  } as unknown as ServiceWorkerContainer

  const env: SwEnvironment = {
    serviceWorker: swContainer,
    isOnline: () => online,
    isVisible: () => visible,
    reload,
    now: () => currentTime,
    addWindowListener: (type, fn) => {
      if (!windowListeners.has(type)) windowListeners.set(type, new Set())
      windowListeners.get(type)!.add(fn)
    },
    removeWindowListener: (type, fn) => {
      windowListeners.get(type)?.delete(fn)
    },
    addDocumentListener: (type, fn) => {
      if (!docListeners.has(type)) docListeners.set(type, new Set())
      docListeners.get(type)!.add(fn)
    },
    removeDocumentListener: (type, fn) => {
      docListeners.get(type)?.delete(fn)
    },
  }

  return {
    env,
    reg,
    swContainer,
    waitingWorker,
    reload,
    setOnline: (v: boolean) => {
      online = v
    },
    setVisible: (v: boolean) => {
      visible = v
    },
    advanceTime: (ms: number) => {
      currentTime += ms
    },
    triggerSw: (type: string) => {
      for (const fn of swListeners.get(type) ?? []) fn()
    },
    triggerWindow: (type: string) => {
      for (const fn of windowListeners.get(type) ?? []) fn()
    },
    triggerDoc: (type: string) => {
      for (const fn of docListeners.get(type) ?? []) fn()
    },
  }
}

describe('createSwUpdateController', () => {
  it('does not reload on first install controllerchange', async () => {
    const mock = createMockServiceWorkerEnv({ hasController: false })
    const ctrl = createSwUpdateController(mock.env)
    ctrl.init()
    await Promise.resolve()

    mock.triggerSw('controllerchange')
    expect(mock.reload).not.toHaveBeenCalled()
    expect(ctrl.getSnapshot().updateAvailable).toBe(false)
    ctrl.destroy()
  })

  it('detects waiting worker, sends SKIP_WAITING on applyUpdate, and reloads on controllerchange', async () => {
    const mock = createMockServiceWorkerEnv({ hasController: true })
    ;(mock.reg as { waiting: ServiceWorker | null }).waiting = mock.waitingWorker
    const ctrl = createSwUpdateController(mock.env)
    ctrl.init()
    await Promise.resolve()
    await Promise.resolve()

    expect(ctrl.getSnapshot().status).toBe('update-available')
    expect(ctrl.getSnapshot().updateAvailable).toBe(true)
    expect(mock.reload).not.toHaveBeenCalled()

    ctrl.applyUpdate()
    expect(mock.waitingWorker.postMessage).toHaveBeenCalledWith({ type: 'SKIP_WAITING' })
    expect(ctrl.getSnapshot().status).toBe('restarting')

    mock.triggerSw('controllerchange')
    expect(mock.reload).toHaveBeenCalledTimes(1)
    ctrl.destroy()
  })

  it('reports offline when checking without network', async () => {
    const mock = createMockServiceWorkerEnv({ hasController: true, online: false })
    const ctrl = createSwUpdateController(mock.env)
    ctrl.init()
    await ctrl.checkForUpdate(true)
    expect(ctrl.getSnapshot().status).toBe('offline')
    ctrl.destroy()
  })

  it('deduplicates foreground checks and avoids duplicate listeners on repeated init', async () => {
    const mock = createMockServiceWorkerEnv({ hasController: true })
    const ctrl = createSwUpdateController(mock.env)
    ctrl.init()
    ctrl.init()
    await Promise.resolve()

    expect(mock.swContainer.register).toHaveBeenCalledTimes(1)

    mock.triggerWindow('focus')
    mock.triggerDoc('visibilitychange')
    await Promise.resolve()
    await Promise.resolve()
    expect(mock.reg.update).toHaveBeenCalledTimes(1)

    mock.advanceTime(61_000)
    mock.triggerWindow('focus')
    await Promise.resolve()
    expect(mock.reg.update).toHaveBeenCalledTimes(2)
    ctrl.destroy()
  })
})
