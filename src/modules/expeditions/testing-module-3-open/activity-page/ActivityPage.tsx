/**
  File: ActivityPage.tsx | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Offer one video activity for the open-flow testing module.

  Usage:
  - Lazy-loaded by Testing Module 3's activity route.

  Notes:
  - The checkpoint is reached only after playback ends.
 */
// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { TrackPlayButton } from '@/module-tools/media-player/components/TrackPlayButton'
import type { ModuleActivityProps } from '@/modules/types'
import { openActivityVideo } from '../data/videos'
import { openVideoWatchedCheckpoint } from '../journal/checkpoints'

export default function OpenActivity({ reachCheckpoint }: ModuleActivityProps) {
  const { t } = useTranslation('testingThree')
  return (
    <section className="max-w-3xl space-y-5">
      <div>
        <p className="font-semibold text-pine">{t('category')}</p>
        <h1>{t('activity.title')}</h1>
        <p className="text-muted">{t('activity.description')}</p>
      </div>
      <div className="panel space-y-3">
        <h2 className="text-xl">{t('media.video.title')}</h2>
        <TrackPlayButton
          track={openActivityVideo.track}
          onEnd={() => reachCheckpoint(openVideoWatchedCheckpoint)}
        />
      </div>
    </section>
  )
}
