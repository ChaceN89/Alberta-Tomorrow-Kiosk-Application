/**
  File: HotspotEditorMarkers.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render existing hotspots and numbered draft markers over editor previews.

  Usage:
  - Placed inside a normalized media surface by editor stages.

  Notes:
  - Marker buttons stop placement clicks from creating duplicate points.
 */

// Application code
import type { HotspotEditorMarkerDraft } from './types'

type HotspotEditorMarkersProps = {
  hotspots: readonly HotspotEditorMarkerDraft[]
  selectedId: string | null
  onSelect: (id: string) => void
}

type ExistingHotspotMarkersProps = {
  hotspots: readonly {
    id: string
    position: { x: number; y: number }
  }[]
}

export function ExistingHotspotMarkers({
  hotspots,
}: ExistingHotspotMarkersProps) {
  return hotspots.map((hotspot) => (
    <span
      key={hotspot.id}
      className="media-hotspot-editor-marker media-hotspot-editor-marker--existing"
      data-editor-hotspot
      aria-hidden="true"
      style={{
        left: `${hotspot.position.x * 100}%`,
        top: `${hotspot.position.y * 100}%`,
      }}
    >
      <span className="media-hotspot-editor-marker__dot" />
    </span>
  ))
}

export function HotspotEditorMarkers({
  hotspots,
  selectedId,
  onSelect,
}: HotspotEditorMarkersProps) {
  return hotspots.map((hotspot, index) => (
    <button
      key={hotspot.draftId}
      type="button"
      aria-label={`Select temporary point ${index + 1}`}
      aria-pressed={selectedId === hotspot.draftId}
      className="media-hotspot-editor-marker media-hotspot-editor-marker--draft"
      data-editor-hotspot
      style={{
        left: `${hotspot.position.x * 100}%`,
        top: `${hotspot.position.y * 100}%`,
      }}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(hotspot.draftId)
      }}
    >
      {index + 1}
    </button>
  ))
}
