export type HapticPattern = 'tap' | 'warp' | 'arrive' | 'copy'

const PATTERNS: Record<HapticPattern, number | number[]> = {
  tap: 12,
  warp: [14, 28, 18],
  arrive: 10,
  copy: [10, 22, 10],
}

/**
 * Triggers subtle device vibration when supported by the browser/OS
 * and allowed by user motion preferences. Fails silently on unsupported devices.
 */
export function triggerHaptic(
  pattern: HapticPattern = 'tap',
  reducedMotion = false,
): void {
  if (reducedMotion || typeof navigator === 'undefined') return
  if (typeof navigator.vibrate !== 'function') return

  try {
    navigator.vibrate(PATTERNS[pattern])
  } catch {
    // Ignore browsers that block vibration outside strict gesture contexts
  }
}
