/**
  File: FrankSlidePoi.tsx | Author: Chace Nielson
  Date Created: Nov 7, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Present the expedition-only Frank Slide archival-photo content.

  Usage:
  - Rendered by the Frank Slide expedition's POI definition.

  Notes:
  - Checkpoint identifiers are supplied only by module POI definitions.
  - The map point marks slide debris north of Highway 3, not the interpretive centre.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import type { MapPoiInfoContentProps } from '@/modules/types'
import { translateMediaHotspots } from '@/modules/utils/translateMediaHotspots'
import {
  frankSlideMountainArchive,
  frankSlideStreetArchive,
} from '../../data/images'

const archiveImages = [
  {
    id: 'mountain',
    asset: frankSlideMountainArchive,
    openKey: 'poi.images.openMountain',
  },
  {
    id: 'street',
    asset: frankSlideStreetArchive,
    openKey: 'poi.images.openStreet',
  },
] as const

export function FrankSlideInfoContent({
  onInteraction,
}: MapPoiInfoContentProps) {
  const { t, i18n } = useTranslation('frankSlide')
  const { openImage } = useMediaViewer()

  return (
    <div className="space-y-4">
      <p>{t('poi.description')}</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {archiveImages.map(({ id, asset, openKey }) => (
          <li key={id}>
            <button
              type="button"
              className="block w-full rounded-lg"
              aria-label={t(openKey)}
              title={t(openKey)}
              onClick={(event) =>
                openImage(
                  {
                    title: t(asset.viewer.title),
                    description: t(asset.viewer.description),
                    alt: t(asset.viewer.alt),
                    src: asset.src,
                    hotspots: translateMediaHotspots(asset.hotspots, (key) =>
                      i18n.t(key, {
                        ns: 'frankSlide',
                        defaultValue: key,
                      }),
                    ),
                  },
                  {
                    onOpen: () => onInteraction?.(id),
                    onHotspotSelect: (hotspot) => {
                      if (hotspot.checkpointId) onInteraction?.(hotspot.id)
                    },
                    origin: event.currentTarget,
                  },
                )
              }
            >
              <img
                src={asset.src}
                alt={t(asset.viewer.alt)}
                className="mapping-poi-info-image"
              />
            </button>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted">{t('poi.imageSourceNote')}</p>
    </div>
  )
}
