/**
  File: useAnchorMeasurement.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Measure an anchored popup and target as the page layout changes.

  Usage:
  - Supply an anchor key, selector, and popup ref to an anchored overlay.

  Notes:
  - A layout key can follow transitions for a bounded time after a layout change.
 */

// React
import { useEffect, useRef, useState, type RefObject } from 'react'

// Application code
import { scrollElementIntoView } from './scrollElementIntoView'

export type AnchorMeasurement = {
  anchor: string
  targetRect: DOMRect
  popupSize: Pick<DOMRectReadOnly, 'width' | 'height'>
  obstructionRect: DOMRect | null
}

export type UseAnchorMeasurementOptions = {
  anchor: string | null
  selector: string | null
  popupRef: RefObject<HTMLElement | null>
  obstructionSelector?: string
  scrollTargetIntoView?: boolean
  scrollDurationMs?: number
  layoutKey?: string | number | boolean | null
  followDurationMs?: number
}

function sameRect(first: DOMRect, second: DOMRect) {
  return (
    first.left === second.left &&
    first.top === second.top &&
    first.width === second.width &&
    first.height === second.height
  )
}

function sameSize(
  first: Pick<DOMRectReadOnly, 'width' | 'height'>,
  second: Pick<DOMRectReadOnly, 'width' | 'height'>,
) {
  return first.width === second.width && first.height === second.height
}

export function useAnchorMeasurement({
  anchor,
  selector,
  popupRef,
  obstructionSelector,
  scrollTargetIntoView = false,
  scrollDurationMs,
  layoutKey,
  followDurationMs = 0,
}: UseAnchorMeasurementOptions) {
  const [measurement, setMeasurement] = useState<AnchorMeasurement | null>(null)
  const previousLayoutKey = useRef(layoutKey)

  useEffect(() => {
    if (!anchor || !selector) {
      previousLayoutKey.current = layoutKey
      return
    }

    let frameId = 0
    let transitionFrameId = 0
    const target = document.querySelector(selector)
    const scrollOperation =
      scrollTargetIntoView && target
        ? scrollElementIntoView(target, scrollDurationMs)
        : null
    let isScrollPending = scrollOperation !== null
    let isDisposed = false

    const measure = () => {
      if (isScrollPending || isDisposed) return

      const currentTarget = document.querySelector(selector)
      const popup = popupRef.current
      if (!currentTarget || !popup) return

      const targetRect = currentTarget.getBoundingClientRect()
      const popupSize = { width: popup.offsetWidth, height: popup.offsetHeight }
      const obstructionRect = obstructionSelector
        ? (document
            .querySelector(obstructionSelector)
            ?.getBoundingClientRect() ?? null)
        : null
      setMeasurement((current) =>
        current?.anchor === anchor &&
        sameRect(current.targetRect, targetRect) &&
        sameSize(current.popupSize, popupSize) &&
        ((current.obstructionRect === null && obstructionRect === null) ||
          (current.obstructionRect !== null &&
            obstructionRect !== null &&
            sameRect(current.obstructionRect, obstructionRect)))
          ? current
          : { anchor, targetRect, popupSize, obstructionRect },
      )
    }
    const scheduleMeasure = () => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(measure)
    }

    const resizeObserver = new ResizeObserver(scheduleMeasure)
    let observedTarget: Element | null = null
    const observedPopup = popupRef.current
    const observedObstruction = obstructionSelector
      ? document.querySelector(obstructionSelector)
      : null
    const observeCurrentTarget = () => {
      const currentTarget = document.querySelector(selector)
      if (currentTarget === observedTarget) return

      if (observedTarget) resizeObserver.unobserve(observedTarget)
      observedTarget = currentTarget
      if (observedTarget) resizeObserver.observe(observedTarget)
    }
    observeCurrentTarget()
    if (observedPopup) resizeObserver.observe(observedPopup)
    if (observedObstruction) resizeObserver.observe(observedObstruction)
    const mutationObserver = new MutationObserver(() => {
      observeCurrentTarget()
      scheduleMeasure()
    })
    mutationObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['class', 'data-tutorial', 'id', 'style'],
      childList: true,
      subtree: true,
    })

    const initialMeasure = window.setTimeout(() => {
      if (scrollOperation) {
        void scrollOperation.finished.then(() => {
          if (isDisposed) return
          isScrollPending = false
          measure()
          frameId = requestAnimationFrame(measure)
        })
      } else {
        measure()
        frameId = requestAnimationFrame(measure)
      }
    }, 0)
    window.addEventListener('resize', scheduleMeasure)
    window.addEventListener('scroll', scheduleMeasure, true)

    const shouldFollowLayout =
      previousLayoutKey.current !== layoutKey && followDurationMs > 0
    previousLayoutKey.current = layoutKey

    if (shouldFollowLayout) {
      const transitionEndsAt = performance.now() + followDurationMs
      const followTransition = () => {
        measure()
        if (performance.now() < transitionEndsAt) {
          transitionFrameId = requestAnimationFrame(followTransition)
        }
      }

      transitionFrameId = requestAnimationFrame(followTransition)
    }

    return () => {
      isDisposed = true
      scrollOperation?.cancel()
      window.clearTimeout(initialMeasure)
      cancelAnimationFrame(frameId)
      cancelAnimationFrame(transitionFrameId)
      mutationObserver.disconnect()
      resizeObserver.disconnect()
      window.removeEventListener('resize', scheduleMeasure)
      window.removeEventListener('scroll', scheduleMeasure, true)
    }
  }, [
    anchor,
    followDurationMs,
    layoutKey,
    obstructionSelector,
    popupRef,
    scrollDurationMs,
    scrollTargetIntoView,
    selector,
  ])

  return measurement?.anchor === anchor ? measurement : null
}
