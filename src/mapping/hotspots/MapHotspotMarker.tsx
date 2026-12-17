/**
  File: MapHotspotMarker.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show one map hotspot as a round button; found hotspots keep their title beside a checkmark.

  Usage:
  - Rendered inside the map by MapHotspotLayer.

  Notes:
  - Only the button is anchored to the location; the title floats beside it so it never shifts the anchor.
  - The title stays hidden until the hotspot is found or selected, so it can be a small surprise.
 */

// Map library
import { Marker } from 'react-map-gl/maplibre'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { CheckIcon } from '@/components/icons/CheckIcon'

type MapHotspotMarkerProps = {
  coordinates: [number, number]
  title: string
  isFound: boolean
  isSelected: boolean
  onOpen: (origin: Element) => void
}

export function MapHotspotMarker({
  coordinates,
  title,
  isFound,
  isSelected,
  onOpen,
}: MapHotspotMarkerProps) {
  const { t } = useTranslation('mapping')
  const isTitleVisible = isFound || isSelected

  return (
    <Marker
      longitude={coordinates[0]}
      latitude={coordinates[1]}
      anchor="center"
    >
      <div className="relative">
        <button
          type="button"
          className="mapping-hotspot-button"
          data-found={isFound}
          aria-label={
            isFound ? t('hotspots.found', { name: title }) : t('hotspots.open')
          }
          onClick={(event) => onOpen(event.currentTarget)}
        >
          {isFound ? (
            <CheckIcon className="size-6" />
          ) : (
            <span
              aria-hidden="true"
              className="text-2xl leading-none font-bold"
            >
              +
            </span>
          )}
        </button>
        {isTitleVisible && (
          <span className="pointer-events-none absolute top-1/2 left-full ml-2 -translate-y-1/2 rounded-full bg-surface px-3 py-1 text-sm font-semibold whitespace-nowrap text-ink shadow-md">
            {title}
          </span>
        )}
      </div>
    </Marker>
  )
}
