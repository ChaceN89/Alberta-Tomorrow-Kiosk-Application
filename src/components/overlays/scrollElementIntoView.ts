/**
  File: scrollElementIntoView.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Scroll an element into view with a caller-controlled duration.

  Usage:
  - Use for tutorial steps that must scroll before their content is shown.

  Notes:
  - Respects reduced-motion preferences and scrolls through nested containers.
 */
const DEFAULT_SCROLL_DURATION_MS = 650
const VIEWPORT_GAP_PX = 16

export type ScrollOperation = {
  finished: Promise<void>
  cancel: () => void
}

function isScrollable(element: HTMLElement) {
  const { overflowY } = window.getComputedStyle(element)
  return (
    /^(auto|overlay|scroll|hidden)$/.test(overflowY) &&
    element.scrollHeight > element.clientHeight
  )
}

function getScrollContainers(target: Element) {
  const containers: HTMLElement[] = []
  let ancestor = target.parentElement

  while (ancestor && ancestor !== document.body) {
    if (isScrollable(ancestor)) containers.push(ancestor)
    ancestor = ancestor.parentElement
  }

  const pageScroller = document.scrollingElement as HTMLElement | null
  if (
    pageScroller &&
    pageScroller.scrollHeight > pageScroller.clientHeight &&
    !containers.includes(pageScroller)
  ) {
    containers.push(pageScroller)
  }

  return containers.reverse()
}

function getScrollDestination(target: Element, container: HTMLElement) {
  const pageScroller = document.scrollingElement
  const isPageScroller = container === pageScroller
  const targetRect = target.getBoundingClientRect()
  const containerRect = container.getBoundingClientRect()
  const viewportTop = isPageScroller
    ? 0
    : containerRect.top + container.clientTop
  const viewportHeight = isPageScroller
    ? window.innerHeight
    : container.clientHeight
  const viewportBottom = viewportTop + viewportHeight
  const targetTop = container.scrollTop + targetRect.top - viewportTop
  const targetHeight = targetRect.height
  let destination: number | null = null

  if (targetHeight > viewportHeight - VIEWPORT_GAP_PX * 2) {
    if (
      targetRect.top < viewportTop + VIEWPORT_GAP_PX ||
      targetRect.top > viewportBottom - VIEWPORT_GAP_PX
    ) {
      destination = targetTop - VIEWPORT_GAP_PX
    }
  } else if (
    targetRect.top < viewportTop + VIEWPORT_GAP_PX ||
    targetRect.bottom > viewportBottom - VIEWPORT_GAP_PX
  ) {
    destination = targetTop - (viewportHeight - targetHeight) / 2
  }

  if (destination === null) return null

  const maxScroll = Math.max(0, container.scrollHeight - viewportHeight)
  const clampedDestination = Math.min(Math.max(destination, 0), maxScroll)

  return Math.abs(clampedDestination - container.scrollTop) < 1
    ? null
    : clampedDestination
}

function animateScroll(
  container: HTMLElement,
  destination: number,
  durationMs: number,
): ScrollOperation {
  let frameId = 0
  let isSettled = false
  let resolveFinished: () => void = () => {}
  const start = container.scrollTop
  const finished = new Promise<void>((resolve) => {
    resolveFinished = resolve
  })
  const finish = () => {
    if (isSettled) return
    isSettled = true
    if (frameId) cancelAnimationFrame(frameId)
    resolveFinished()
  }

  if (durationMs <= 0) {
    container.scrollTop = destination
    finish()
  } else {
    const startedAt = performance.now()
    const animate = (now: number) => {
      if (isSettled) return

      const progress = Math.min((now - startedAt) / durationMs, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      container.scrollTop = start + (destination - start) * easedProgress

      if (progress === 1) {
        container.scrollTop = destination
        finish()
      } else {
        frameId = requestAnimationFrame(animate)
      }
    }

    frameId = requestAnimationFrame(animate)
  }

  return {
    finished,
    cancel: finish,
  }
}

export function scrollElementIntoView(
  target: Element,
  durationMs = DEFAULT_SCROLL_DURATION_MS,
): ScrollOperation | null {
  if (!target.isConnected) return null

  const containers = getScrollContainers(target)
  const containersNeedingScroll = containers.filter(
    (container) => getScrollDestination(target, container) !== null,
  )
  if (containersNeedingScroll.length === 0) return null

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  const safeDuration = Number.isFinite(durationMs)
    ? Math.max(0, durationMs)
    : DEFAULT_SCROLL_DURATION_MS
  const durationPerContainer = prefersReducedMotion
    ? 0
    : safeDuration / containersNeedingScroll.length
  let isCancelled = false
  let cancelActiveScroll: () => void = () => {}

  const finished = (async () => {
    for (const container of containers) {
      if (isCancelled || !target.isConnected) return

      const destination = getScrollDestination(target, container)
      if (destination === null) continue

      const operation = animateScroll(
        container,
        destination,
        durationPerContainer,
      )
      cancelActiveScroll = operation.cancel
      await operation.finished
    }
  })()

  return {
    finished,
    cancel: () => {
      isCancelled = true
      cancelActiveScroll()
    },
  }
}
