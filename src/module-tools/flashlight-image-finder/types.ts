/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define image targets and the public flashlight finder options.

  Usage:
  - Imported by the flashlight finder and its module examples.

  Notes:
  - Target positions are normalized against the source image.
 */

// React
import type { ReactNode } from 'react'

export type FlashlightImageFinderTarget = {
  id: string
  label: string
  description?: string
  position: {
    x: number
    y: number
  }
  // Normalized against the source image's shorter side.
  radius: number
}

export type FlashlightImageFinderProps = {
  imageSrc: string
  imageAlt: string
  title: string
  instructions: string
  openLabel?: string
  targets: readonly FlashlightImageFinderTarget[]
  initialFoundTargetIds?: readonly string[]
  allowReset?: boolean
  renderTrigger?: (openFinder: () => void) => ReactNode
  defaultOpen?: boolean // Open on first render, for callers that mount the finder when needed.
  onOpen?: () => void
  onClose?: () => void
  // Called once per target so a module can connect finds to its own checkpoint.
  onTargetFound?: (targetId: string) => void
}
