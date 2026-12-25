/**
 * @file apps/public/src/components/ui/timeline-utils/touch.ts
 * @description Pointer-capture helpers for drag/flick timeline gestures.
 */
export const TOUCH_GESTURE_CLASS = "select-none";

export function capturePointer(target: EventTarget | null, pointerId: number) {
  if (target instanceof HTMLElement && typeof target.setPointerCapture === "function") {
    try {
      target.setPointerCapture(pointerId);
    } catch {
      // Ignore if pointer already ended.
    }
  }
}

export function releasePointer(target: EventTarget | null, pointerId: number) {
  if (target instanceof HTMLElement && typeof target.releasePointerCapture === "function") {
    try {
      if (target.hasPointerCapture(pointerId)) {
        target.releasePointerCapture(pointerId);
      }
    } catch {
      // Ignore if pointer already released.
    }
  }
}
