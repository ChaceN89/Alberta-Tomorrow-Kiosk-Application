/**
  File: useFlashlightImageStage.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Manage image fitting, flashlight movement, and target illumination.

  Usage:
  - Called by FlashlightImageStage.

  Notes:
  - The light and target coordinates use the rendered image's bounds.
 */

// React
import { useEffect, useRef, useState } from 'react'
import type {
  KeyboardEvent,
  PointerEvent,
  SyntheticEvent,
  CSSProperties,
} from 'react'

// Application code
import type { FlashlightImageFinderTarget } from '../types'

type Dimensions = {
  width: number
  height: number
}

type ViewportStyle = CSSProperties & {
  '--light-x': string
  '--light-y': string
  '--light-radius': string
}

const MAX_LIGHT_RADIUS_PX = 200

export function useFlashlightImageStage() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [viewportSize, setViewportSize] = useState<Dimensions>({
    width: 0,
    height: 0,
  })
  const [imageSize, setImageSize] = useState<Dimensions | null>(null)
  const [imageFailed, setImageFailed] = useState(false)
  const [imageAttempt, setImageAttempt] = useState(0)
  const [lightPosition, setLightPosition] = useState({ x: 0.12, y: 0.12 })

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const updateSize = () => {
      const style = getComputedStyle(viewport)
      const horizontalPadding =
        Number.parseFloat(style.paddingLeft) +
        Number.parseFloat(style.paddingRight)
      const verticalPadding =
        Number.parseFloat(style.paddingTop) +
        Number.parseFloat(style.paddingBottom)

      setViewportSize({
        width: Math.max(0, viewport.clientWidth - horizontalPadding),
        height: Math.max(0, viewport.clientHeight - verticalPadding),
      })
    }
    const observer = new ResizeObserver(updateSize)

    observer.observe(viewport)
    updateSize()
    return () => observer.disconnect()
  }, [])

  const scale =
    imageSize && viewportSize.width > 0 && viewportSize.height > 0
      ? Math.min(
          viewportSize.width / imageSize.width,
          viewportSize.height / imageSize.height,
        )
      : 0
  const stageSize = {
    width: imageSize ? imageSize.width * scale : 0,
    height: imageSize ? imageSize.height * scale : 0,
  }
  const lightRadius = Math.min(
    MAX_LIGHT_RADIUS_PX,
    Math.min(viewportSize.width, viewportSize.height) * 0.2,
  )
  const stageStyle: CSSProperties = {
    width: stageSize.width,
    height: stageSize.height,
  }
  const viewportStyle: ViewportStyle = {
    '--light-x': `${lightPosition.x * 100}%`,
    '--light-y': `${lightPosition.y * 100}%`,
    '--light-radius': `${lightRadius}px`,
  }

  const handleImageLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = event.currentTarget
    if (naturalWidth <= 0 || naturalHeight <= 0) {
      setImageFailed(true)
      return
    }

    setImageSize({ width: naturalWidth, height: naturalHeight })
    setImageFailed(false)
  }

  const retryImage = () => {
    setImageFailed(false)
    setImageSize(null)
    setImageAttempt((attempt) => attempt + 1)
  }

  const moveLight = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    if (bounds.width <= 0 || bounds.height <= 0) return

    setLightPosition({
      x: Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width)),
      y: Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height)),
    })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return

    const step = event.shiftKey ? 0.1 : 0.04
    const next = { ...lightPosition }

    if (event.key === 'ArrowLeft') next.x -= step
    else if (event.key === 'ArrowRight') next.x += step
    else if (event.key === 'ArrowUp') next.y -= step
    else if (event.key === 'ArrowDown') next.y += step
    else return

    event.preventDefault()
    setLightPosition({
      x: Math.min(1, Math.max(0, next.x)),
      y: Math.min(1, Math.max(0, next.y)),
    })
  }

  const isIlluminated = (target: FlashlightImageFinderTarget) => {
    if (stageSize.width <= 0 || stageSize.height <= 0) return false

    const imageOffsetX = (viewportSize.width - stageSize.width) / 2
    const imageOffsetY = (viewportSize.height - stageSize.height) / 2
    const targetRadius =
      target.radius * Math.min(stageSize.width, stageSize.height)
    const targetX = imageOffsetX + target.position.x * stageSize.width
    const targetY = imageOffsetY + target.position.y * stageSize.height
    const dx = lightPosition.x * viewportSize.width - targetX
    const dy = lightPosition.y * viewportSize.height - targetY

    return Math.hypot(dx, dy) <= lightRadius + targetRadius
  }

  const getTargetSize = (target: FlashlightImageFinderTarget) =>
    Math.max(
      48,
      target.radius * Math.min(stageSize.width, stageSize.height) * 2,
    )

  return {
    viewportRef,
    imageSize,
    imageFailed,
    imageAttempt,
    stageSize,
    stageStyle,
    viewportStyle,
    handleImageLoad,
    moveLight,
    handleKeyDown,
    isIlluminated,
    getTargetSize,
    retryImage,
    failImage: () => setImageFailed(true),
  }
}
