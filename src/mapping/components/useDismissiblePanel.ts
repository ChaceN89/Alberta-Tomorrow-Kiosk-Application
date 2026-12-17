/**
  File: useDismissiblePanel.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Close a rail panel when the learner presses Escape or clicks outside it.
  - A panel can opt to stay open while the map is pressed, so the map can still be moved.

  Usage:
  - Map rail panels (map view, study areas, layers) pass their root and trigger refs and open state.

  Notes:
  - Escape returns focus to the trigger button.
 */

// React
import { useEffect } from 'react'
import type { RefObject } from 'react'

export function useDismissiblePanel(
  isOpen: boolean,
  setIsOpen: (isOpen: boolean) => void,
  rootRef: RefObject<HTMLElement | null>,
  triggerRef: RefObject<HTMLElement | null>,
  keepOpenOnMapPress = false, // Lets the map be dragged and clicked while the panel stays open.
) {
  useEffect(() => {
    if (!isOpen) return

    const closeOnOutsidePress = (event: PointerEvent) => {
      const target = event.target as Node
      if (rootRef.current?.contains(target)) return
      if (
        keepOpenOnMapPress &&
        target instanceof Element &&
        target.closest('.maplibregl-map')
      )
        return
      setIsOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      triggerRef.current?.focus()
    }

    document.addEventListener('pointerdown', closeOnOutsidePress)
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePress)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen, setIsOpen, rootRef, triggerRef, keepOpenOnMapPress])
}
