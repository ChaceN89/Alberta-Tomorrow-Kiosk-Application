/**
  File: HotspotEditorMediaSelector.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Select the image, message, or model sample for hotspot setup.

  Usage:
  - Rendered at the top of MediaHotspotEditor.

  Notes:
  - Selecting another type clears the current unsaved draft points.
 */

// Localization
import { useTranslation } from 'react-i18next'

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
  const { t } = useTranslation('development')

  return (
    <label className="block max-w-sm space-y-1">
      <span className="font-semibold">{t('hotspotEditor.mediaTypeLabel')}</span>
      <select
        className="input w-full"
        value={mediaType}
        onChange={(event) => {
          if (isHotspotEditorMediaType(event.target.value)) {
            onChange(event.target.value)
          }
        }}
      >
        <option value="image">{t('hotspotEditor.mediaTypes.image')}</option>
        <option value="message">{t('hotspotEditor.mediaTypes.message')}</option>
        <option value="model">{t('hotspotEditor.mediaTypes.model')}</option>
      </select>
      <p className="text-sm text-muted">
        {t('hotspotEditor.typeSwitchNotice')}
      </p>
    </label>
  )
}
