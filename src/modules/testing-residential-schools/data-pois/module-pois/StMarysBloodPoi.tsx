/**
  File: StMarysBloodPoi.tsx | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render St. Mary's school details, audio, and the supplied image viewer.

  Usage:
  - Opened by selecting the St. Mary's point on the residential-schools map.

  Notes:
  - Media milestones are emitted as POI interactions for module-owned mapping.
 */

// React
import { useId } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { TrackPlayButton } from '@/module-tools/media-player/components/TrackPlayButton'
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import type { MapPoiInfoContentProps } from '@/modules/types'
import { translateMediaHotspots } from '@/modules/utils/translateMediaHotspots'
import { bloodSchoolAudioAsset } from '../../data/audio'
import {
  bloodSchoolChildrenPhoto,
  bloodSchoolLandscape,
} from '../../data/images'
import { ResidentialSchoolPoiDetails } from './ResidentialSchoolPoiDetails'
import { useResidentialSchool } from './useResidentialSchool'

export function StMarysBloodPoi({ onInteraction }: MapPoiInfoContentProps) {
  const { t, i18n } = useTranslation('residentialSchool')
  const { openImage } = useMediaViewer()
  const school = useResidentialSchool('st-marys-blood')
  const headingId = useId()

  return (
    <ResidentialSchoolPoiDetails
      school={school}
      image={bloodSchoolLandscape.src}
    >
      <section className="space-y-3" aria-labelledby={headingId}>
        <h3 id={headingId} className="font-semibold">
          {t('activity.media.heading')}
        </h3>
        <TrackPlayButton
          track={bloodSchoolAudioAsset.track}
          onEnd={() => onInteraction?.('audioFinished')}
        />
        <button
          type="button"
          className="button-secondary"
          onClick={(event) =>
            openImage(
              {
                title: t(bloodSchoolChildrenPhoto.viewer.title),
                description: t(bloodSchoolChildrenPhoto.viewer.description),
                alt: t(bloodSchoolChildrenPhoto.viewer.alt),
                src: bloodSchoolChildrenPhoto.src,
                hotspots: translateMediaHotspots(
                  bloodSchoolChildrenPhoto.hotspots,
                  (key) =>
                    i18n.t(key, {
                      ns: 'residentialSchool',
                      defaultValue: key,
                    }),
                ),
              },
              {
                onOpen: () => onInteraction?.('photoViewed'),
                onHotspotSelect: (hotspot) => {
                  if (hotspot.checkpointId) onInteraction?.(hotspot.id)
                },
                origin: event.currentTarget,
              },
            )
          }
        >
          {t('activity.media.bloodPhoto.open')}
        </button>
      </section>
    </ResidentialSchoolPoiDetails>
  )
}
