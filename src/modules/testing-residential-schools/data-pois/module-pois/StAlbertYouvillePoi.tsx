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
import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { TrackPlayButton } from '@/module-tools/media-player/components/TrackPlayButton'
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import type { MapPoiInfoContentProps } from '@/modules/types'
import { stAlbertSampleMessage } from '../../data/messages'
import { stAlbertYouTubeTrack } from '../../data/videos'
import { stAlbertRiverValley } from '../../data/images'
import { ResidentialSchoolPoiDetails } from './ResidentialSchoolPoiDetails'
import { useResidentialSchool } from './useResidentialSchool'

export function StAlbertYouvillePoi({ onInteraction }: MapPoiInfoContentProps) {
  const { t } = useTranslation('residentialSchool')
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
              {
                title: t(stAlbertSampleMessage.content.title),
                subtitle: stAlbertSampleMessage.content.subtitle
                  ? t(stAlbertSampleMessage.content.subtitle)
                  : undefined,
                message: t(stAlbertSampleMessage.content.message),
                images:
                  stAlbertSampleMessage.content.images?.map((image) => ({
                    src: image.src,
                    alt: t(image.alt),
                  })) ?? [],
              },
              {
                onOpen: () => onInteraction?.('messageOpened'),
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
