/**
  File: MediaPlayerExamples.tsx | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Exercise queued audio, YouTube, and direct-video tracks from the developer page.

  Usage:
  - Rendered by DeveloperPage inside the app's AudioPlayerProvider.

  Notes:
  - Reuses sample media already included by the residential schools and geology modules.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { TrackPlayButton } from '@/module-tools/media-player/components/TrackPlayButton'
import { geologyVideos } from '@/modules/testing-geology/data/videos'
import { bloodSchoolAudioAsset } from '@/modules/testing-residential-schools/data/audio'
import { banffDirectVideoAsset } from '@/mapping/POIs/poi-points/banff'
import { calgaryDirectVideoAsset } from '@/mapping/POIs/poi-points/calgary'

export function MediaPlayerExamples() {
  const { t } = useTranslation('development')
  return (
    <section
      aria-labelledby="developer-media-player-title"
      className="space-y-4"
    >
      <div className="space-y-2">
        <h2 id="developer-media-player-title">{t('mediaPlayerExamples')}</h2>
        <p className="text-muted">{t('mediaPlayerExamplesDescription')}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="panel space-y-3 p-5 md:p-6">
          <h3 className="font-semibold">{t('playAudioSample')}</h3>
          <TrackPlayButton track={bloodSchoolAudioAsset.track} />
        </article>
        {geologyVideos.map((video) => (
          <article key={video.track.id} className="panel space-y-3 p-5 md:p-6">
            <h3 className="font-semibold">{t('playYoutubeSample')}</h3>
            <TrackPlayButton track={video.track} />
          </article>
        ))}
        <article className="panel space-y-3 p-5 md:p-6">
          <h3 className="font-semibold">{t('verticalVideoSample')}</h3>
          <TrackPlayButton track={banffDirectVideoAsset.track} />
        </article>
        <article className="panel space-y-3 p-5 md:p-6">
          <h3 className="font-semibold">{t('horizontalVideoSample')}</h3>
          <TrackPlayButton track={calgaryDirectVideoAsset.track} />
        </article>
      </div>
    </section>
  )
}
