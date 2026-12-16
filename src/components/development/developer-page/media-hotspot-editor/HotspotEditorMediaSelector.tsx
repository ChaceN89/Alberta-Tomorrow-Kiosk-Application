/**
  File: HotspotEditorMediaSelector.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Select the image, message, or model sample for hotspot setup.

  Usage:
  - Rendered at the top of MediaHotspotEditor.

  Notes:
  - Selecting another type clears the current unsaved draft points.
 */

// Application code
import type { HotspotEditorMediaType } from './types'

type HotspotEditorMediaSelectorProps = {
  mediaType: HotspotEditorMediaType
  onChange: (mediaType: HotspotEditorMediaType) => void
}

function isHotspotEditorMediaType(
  value: string,
): value is HotspotEditorMediaType {
  return value === 'image' || value === 'message' || value === 'model'
}

export function HotspotEditorMediaSelector({
  mediaType,
  onChange,
}: HotspotEditorMediaSelectorProps) {
  return (
    <label className="block max-w-sm space-y-1">
      <span className="font-semibold">Sample media type</span>
      <select
        className="input w-full"
        value={mediaType}
        onChange={(event) => {
          if (isHotspotEditorMediaType(event.target.value)) {
            onChange(event.target.value)
          }
        }}
      >
        <option value="image">Image</option>
        <option value="message">Message</option>
        <option value="model">3D model</option>
      </select>
      <p className="text-sm text-muted">
        Changing the sample clears unsaved temporary points.
      </p>
    </label>
  )
}
