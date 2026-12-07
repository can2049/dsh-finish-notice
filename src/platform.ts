/**
 * Browser capabilities the reminder path depends on: Notification permission,
 * window focus, and the short chime.
 *
 * Everything here is defensive: a missing or blocked capability degrades to the
 * in-page reminder stack instead of failing the plugin.
 */

/** Notification permission, plus `unsupported` outside a secure browser context. */
export type PermissionState = 'granted' | 'denied' | 'default' | 'unsupported'

/** Read the current permission without prompting. */
export function currentPermission(): PermissionState {
  try {
    if (typeof window === 'undefined' || typeof window.Notification === 'undefined') return 'unsupported'
    const permission = window.Notification.permission
    return permission === 'granted' || permission === 'denied' || permission === 'default' ? permission : 'default'
  } catch {
    return 'unsupported'
  }
}

/** Ask for permission; safe to call from a click handler, resolves to the resulting state. */
export function requestPermission(): Promise<PermissionState> {
  try {
    if (typeof window === 'undefined' || typeof window.Notification === 'undefined') {
      return Promise.resolve('unsupported')
    }
    return Promise.resolve(window.Notification.requestPermission()).then(
      () => currentPermission(),
      () => currentPermission(),
    )
  } catch {
    return Promise.resolve(currentPermission())
  }
}

/** Whether someone is looking at this page right now. */
export function pageIsActive(): boolean {
  try {
    if (typeof document === 'undefined') return false
    if (document.visibilityState !== 'visible') return false
    return typeof document.hasFocus === 'function' ? document.hasFocus() : true
  } catch {
    return false
  }
}

/** Short two-tone chime; silent when the browser blocks audio. */
export interface Chime {
  /** Play once; the context is created on the first call. */
  play(): void
  /** Release the audio context. */
  dispose(): void
}

type AudioContextCtor = new () => AudioContext

/** Resolve the constructor, tolerating the older `webkit` spelling. */
function audioConstructor(): AudioContextCtor | undefined {
  if (typeof window === 'undefined') return undefined
  const ctor = window.AudioContext
    ?? (window as unknown as { webkitAudioContext?: AudioContextCtor }).webkitAudioContext
  return typeof ctor === 'function' ? ctor : undefined
}

/** @returns the chime handle owned by the plugin fiber. */
export function createChime(): Chime {
  let context: AudioContext | undefined
  const play = (): void => {
    try {
      const Ctor = audioConstructor()
      if (Ctor === undefined) return
      context = context ?? new Ctor()
      if (context.state === 'suspended') void context.resume()
      const start = context.currentTime
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(880, start)
      oscillator.frequency.setValueAtTime(1174.66, start + 0.12)
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.07, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.3)
      oscillator.connect(gain)
      gain.connect(context.destination)
      oscillator.start(start)
      oscillator.stop(start + 0.32)
    } catch (error) {
      console.warn('[dsh-finish-notice] cannot play the chime:', error)
    }
  }
  const dispose = (): void => {
    const current = context
    context = undefined
    if (current === undefined) return
    try {
      void current.close()
    } catch {
      /* an already-closed context is fine */
    }
  }
  return { play, dispose }
}