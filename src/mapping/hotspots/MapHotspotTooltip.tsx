/**
  File: MapHotspotTooltip.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show a small tooltip with a hotspot's name and description, anchored to its map position.

  Usage:
  - Rendered inside the map by MapHotspotLayer for tooltip hotspots.

  Notes:
  - Closes with its button, or when another hotspot is opened.
 */

// Map library
import { Popup } from 'react-map-gl/maplibre'

// Localization
import { useTranslation } from 'react-i18next'

type MapHotspotTooltipProps = {
  coordinates: [number, number]
  title: string
  description: string
  onClose: () => void
}

export function MapHotspotTooltip({
  coordinates,
  title,
  description,
  onClose,
}: MapHotspotTooltipProps) {
  const { t } = useTranslation('mapping')

  return (
    <Popup
      longitude={coordinates[0]}
      latitude={coordinates[1]}
      anchor="bottom"
      offset={28}
      closeButton={false}
      closeOnClick={false}
      maxWidth="20rem"
      className="mapping-hotspot-tooltip"
      onClose={onClose}
    >
      <div className="flex items-start gap-2">
        <h3 className="flex-1 text-base font-bold text-pine">{title}</h3>
        <button
          type="button"
          className="mapping-hotspot-tooltip__close"
          aria-label={t('hotspots.close')}
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <p className="mt-1 text-sm text-ink">{description}</p>
    </Popup>
  )
}
