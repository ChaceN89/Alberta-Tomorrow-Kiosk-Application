/**
  File: hotspotEditorCoordinates.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Convert pointer coordinates into normalized media-surface positions.

  Usage:
  - Used by image and message placement stages.

  Notes:
  - Coordinates use the top-left origin and clamp to the surface bounds.
 */

// Application code
import type { HotspotEditorPoint2D } from './types'

export function getNormalizedPoint(
  clientX: number,
  clientY: number,
  surface: HTMLElement,
): HotspotEditorPoint2D | null {
  const bounds = surface.getBoundingClientRect()
  if (bounds.width <= 0 || bounds.height <= 0) return null

  return {
    x: Math.min(1, Math.max(0, (clientX - bounds.left) / bounds.width)),
    y: Math.min(1, Math.max(0, (clientY - bounds.top) / bounds.height)),
  }
}
