/**
  File: MediaHotspotLayer.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render selectable hotspot markers and their bounded information popovers.

  Usage:
  - Positioned over image and 3D model stages by their viewer bodies.

  Notes:
  - Position values are supplied in stage-relative CSS coordinates.
 */

// React
import { useId, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// React
import type { CSSProperties } from 'react'

// Application code
import type { MediaHotspotCopy } from '../provider/types'

export type MediaHotspotPosition = {
  left: string
  top: string
  align: 'left' | 'right'
  placement: 'above' | 'below'
}

type MediaHotspotLayerProps = {
  hotspots: readonly MediaHotspotCopy[]
  positions?: Readonly<Record<string, MediaHotspotPosition>>
  onHotspotHover?: (hotspot: MediaHotspotCopy) => void
  onHotspotSelect?: (hotspot: MediaHotspotCopy) => void
  registerMarker?: (id: string, element: HTMLDivElement | null) => void
  variant?: 'viewer' | 'editor'
}

export function MediaHotspotLayer({
  hotspots,
  positions = {},
  onHotspotHover,
  onHotspotSelect,
  registerMarker,
  variant = 'viewer',
}: MediaHotspotLayerProps) {
  const { t } = useTranslation('moduleTools')
  const layerId = useId()
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [pinnedIds, setPinnedIds] = useState<Set<string>>(() => new Set())

  return (
    <div className="media-viewer-hotspot-layer">
      {hotspots.map((hotspot, index) => {
        const position = positions[hotspot.id]
        const isPinned = pinnedIds.has(hotspot.id)
        const isOpen = isPinned || hoveredId === hotspot.id
        const popoverId = `${layerId}-${hotspot.id}`
        const markerStyle: CSSProperties = position
          ? { left: position.left, top: position.top }
          : { left: 0, top: 0, visibility: 'hidden' }

        return (
          <div
            key={hotspot.id}
            ref={(element) => registerMarker?.(hotspot.id, element)}
            data-hotspot-marker
            className="media-viewer-hotspot-marker"
            data-align={position?.align ?? 'left'}
            data-placement={position?.placement ?? 'below'}
            data-open={isOpen}
            style={markerStyle}
            onMouseEnter={() => {
              setHoveredId(hotspot.id)
              onHotspotHover?.(hotspot)
            }}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => {
              setHoveredId(hotspot.id)
              onHotspotHover?.(hotspot)
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setHoveredId(null)
              }
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setPinnedIds(new Set())
                setHoveredId(null)
              }
            }}
          >
            <button
              type="button"
              className={`media-viewer-hotspot-button ${
                variant === 'editor'
                  ? 'media-viewer-hotspot-button--editor'
                  : ''
              }`}
              aria-label={t('mediaViewer.hotspotOpen', {
                description: hotspot.description,
              })}
              aria-controls={popoverId}
              aria-expanded={isOpen}
              onClick={() => {
                setHoveredId(null)
                setPinnedIds((current) => {
                  const next = new Set(current)
                  if (next.has(hotspot.id)) next.delete(hotspot.id)
                  else next.add(hotspot.id)
                  return next
                })
                if (!isPinned) onHotspotSelect?.(hotspot)
              }}
            >
              <span aria-hidden="true">
                {variant === 'editor' ? index + 1 : null}
              </span>
            </button>
            {isOpen && (
              <div
                id={popoverId}
                className="media-viewer-hotspot-popover"
                data-pinned={isPinned}
                role="group"
                aria-label={hotspot.description}
              >
                {isPinned && (
                  <button
                    type="button"
                    className="media-viewer-hotspot-close"
                    aria-label={t('mediaViewer.hotspotClose')}
                    onClick={() => {
                      setPinnedIds((current) => {
                        const next = new Set(current)
                        next.delete(hotspot.id)
                        return next
                      })
                      setHoveredId(null)
                    }}
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                )}
                <p className="text-sm">{hotspot.description}</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
