/**
  File: StAlbertYouvillePoi.tsx | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render St. Albert school details, video, and sample message viewer.

  Usage:
  - Opened by selecting the St. Albert point on the residential-schools map.

  Notes:
  - Message and media milestones are emitted as POI interactions.
 */

// React
import { useId } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { TrackPlayButton } from '@/module-tools/media-player/components/TrackPlayButton'
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import type { MapPoiInfoContentProps } from '@/modules/types'
import { translateMessageViewerContent } from '@/modules/utils/translateMediaHotspots'
import { stAlbertSampleMessage } from '../../data/messages'
import { stAlbertYouTubeTrack } from '../../data/videos'
import { stAlbertRiverValley } from '../../data/images'
import { ResidentialSchoolPoiDetails } from './ResidentialSchoolPoiDetails'
import { useResidentialSchool } from './useResidentialSchool'

export function StAlbertYouvillePoi({ onInteraction }: MapPoiInfoContentProps) {
  const { t, i18n } = useTranslation('residentialSchool')
  const { openMessage } = useMediaViewer()
  const school = useResidentialSchool('st-albert-youville')
  const headingId = useId()

  return (
    <ResidentialSchoolPoiDetails
      school={school}
      image={stAlbertRiverValley.src}
    >
      <section className="space-y-3" aria-labelledby={headingId}>
        <h3 id={headingId} className="font-semibold">
          {t('activity.media.heading')}
        </h3>
        <TrackPlayButton
          track={stAlbertYouTubeTrack.track}
          onEnd={() => onInteraction?.('videoFinished')}
        />
        <button
          type="button"
          className="button-secondary"
          onClick={(event) =>
            openMessage(
              translateMessageViewerContent(
                stAlbertSampleMessage.content,
                (key) =>
                  i18n.t(key, {
                    ns: 'residentialSchool',
                    defaultValue: key,
                  }),
              ),
              {
                onOpen: () => onInteraction?.('messageOpened'),
                onHotspotSelect: (hotspot) => {
                  if (hotspot.checkpointId) onInteraction?.(hotspot.id)
                },
                origin: event.currentTarget,
              },
            )
          }
        >
          {t('activity.media.stAlbertMessage.open')}
        </button>
      </section>
    </ResidentialSchoolPoiDetails>
  )
}
