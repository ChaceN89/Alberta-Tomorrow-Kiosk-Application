/**
  File: TargetSpotlight.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Dim the viewport, with optional cutouts for selector-matched targets.

  Usage:
  - Render during a tutorial step with stable target selectors, or none for a full dim.

  Notes:
  - Target positions follow scrolling, resizing, and layout changes.
 */

// React
import { useEffect, useId, useState } from 'react'

type SpotlightCutout = {
  left: number
  top: number
  width: number
  height: number
  radius: number
}

type ViewportSize = {
  width: number
  height: number
}

type TargetSpotlightProps = {
  selectors: readonly string[]
  active: boolean
  padding?: number
}

function sameCutouts(first: SpotlightCutout[], second: SpotlightCutout[]) {
  return (
    first.length === second.length &&
    first.every((cutout, index) => {
      const next = second[index]
      return (
        cutout.left === next.left &&
        cutout.top === next.top &&
        cutout.width === next.width &&
        cutout.height === next.height &&
        cutout.radius === next.radius
      )
    })
  )
}

export function TargetSpotlight({
  selectors,
  active,
  padding = 12,
}: TargetSpotlightProps) {
  const [cutouts, setCutouts] = useState<SpotlightCutout[]>([])
  const [isScrolling, setIsScrolling] = useState(false)
  const [viewport, setViewport] = useState<ViewportSize>({
    width: 0,
    height: 0,
  })
  const maskId = `target-spotlight-mask-${useId().replace(/:/g, '')}`

  useEffect(() => {
    if (!active) return

    let frameId = 0
    let scrollTimeoutId = 0
    const observedTargets = new Set<Element>()
    const resizeObserver = new ResizeObserver(scheduleUpdate)

    const updateSpotlight = () => {
      frameId = 0
      const currentTargets = selectors
        .map((selector) => document.querySelector(selector))
        .filter((target): target is Element => target !== null)
      const currentTargetSet = new Set(currentTargets)

      observedTargets.forEach((target) => {
        if (!currentTargetSet.has(target)) {
          resizeObserver.unobserve(target)
          observedTargets.delete(target)
        }
      })
      currentTargets.forEach((target) => {
        if (!observedTargets.has(target)) {
          resizeObserver.observe(target)
          observedTargets.add(target)
        }
      })

      const nextCutouts = currentTargets.flatMap((target) => {
        const rect = target.getBoundingClientRect()
        const left = Math.max(0, rect.left - padding)
        const top = Math.max(0, rect.top - padding)
        const right = Math.min(window.innerWidth, rect.right + padding)
        const bottom = Math.min(window.innerHeight, rect.bottom + padding)
        if (right <= left || bottom <= top) return []

        const radiusStyle = window.getComputedStyle(target).borderTopLeftRadius
        const radiusValue = Number.parseFloat(radiusStyle) || 0
        const elementRadius = radiusStyle.includes('%')
          ? (Math.min(rect.width, rect.height) * radiusValue) / 100
          : radiusValue
        const width = right - left
        const height = bottom - top

        return [
          {
            left,
            top,
            width,
            height,
            radius: Math.min(elementRadius + padding, width / 2, height / 2),
          },
        ]
      })

      setViewport((current) =>
        current.width === window.innerWidth &&
        current.height === window.innerHeight
          ? current
          : { width: window.innerWidth, height: window.innerHeight },
      )
      setCutouts((current) =>
        sameCutouts(current, nextCutouts) ? current : nextCutouts,
      )
    }

    function scheduleUpdate() {
      if (frameId) return
      frameId = requestAnimationFrame(updateSpotlight)
    }

    const handleScroll = () => {
      setIsScrolling(true)
      window.clearTimeout(scrollTimeoutId)
      scrollTimeoutId = window.setTimeout(() => setIsScrolling(false), 140)
      scheduleUpdate()
    }

    const mutationObserver = new MutationObserver(scheduleUpdate)
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    })
    window.addEventListener('resize', scheduleUpdate)
    document.addEventListener('scroll', handleScroll, true)
    window.addEventListener('scroll', handleScroll, true)
    scheduleUpdate()

    return () => {
      window.removeEventListener('resize', scheduleUpdate)
      document.removeEventListener('scroll', handleScroll, true)
      window.removeEventListener('scroll', handleScroll, true)
      mutationObserver.disconnect()
      resizeObserver.disconnect()
      window.clearTimeout(scrollTimeoutId)
      setIsScrolling(false)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [active, padding, selectors])

  if (!active || viewport.width === 0 || viewport.height === 0) return null
  const visibleCutouts = isScrolling ? [] : cutouts

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-(--z-tutorial-spotlight) size-full"
      viewBox={`0 0 ${viewport.width} ${viewport.height}`}
      preserveAspectRatio="none"
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          <rect width={viewport.width} height={viewport.height} fill="white" />
          {visibleCutouts.map((cutout, index) => (
            <rect
              key={`cutout-${index}`}
              x={cutout.left}
              y={cutout.top}
              width={cutout.width}
              height={cutout.height}
              rx={cutout.radius}
              ry={cutout.radius}
              fill="black"
            />
          ))}
        </mask>
      </defs>
      <rect
        className="target-spotlight__backdrop"
        width={viewport.width}
        height={viewport.height}
        mask={`url(#${maskId})`}
      />
      {visibleCutouts.map((cutout, index) => (
        <g key={`outline-${index}`} className="target-spotlight__outline">
          <rect
            x={cutout.left}
            y={cutout.top}
            width={cutout.width}
            height={cutout.height}
            rx={cutout.radius}
            ry={cutout.radius}
            fill="none"
            stroke="rgb(255 255 255 / 24%)"
            strokeWidth="8"
          />
          <rect
            x={cutout.left}
            y={cutout.top}
            width={cutout.width}
            height={cutout.height}
            rx={cutout.radius}
            ry={cutout.radius}
            fill="none"
            stroke="rgb(255 255 255 / 96%)"
            strokeWidth="2"
          />
        </g>
      ))}
    </svg>
  )
}
