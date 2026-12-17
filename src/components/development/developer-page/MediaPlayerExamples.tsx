/**
  File: MediaPlayerExamples.tsx | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Exercise queued audio, YouTube, and direct-video tracks from the developer page.

  Usage:
  - Rendered by DeveloperPage inside the app's AudioPlayerProvider.

  Notes:
  - Reuses the sample media defined by the testing module.
 */

// Application code
import { TrackPlayButton } from '@/module-tools/media-player/components/TrackPlayButton'
import { testingVideo } from '@/modules/expeditions/testing-module-1/data/videos'
import { songAsset } from '@/modules/expeditions/testing-module-1/data/audio'
import { banffDirectVideoAsset } from '@/mapping/POIs/poi-points/banff'
import { calgaryDirectVideoAsset } from '@/mapping/POIs/poi-points/calgary'

export function MediaPlayerExamples() {
  return (
    <section
      aria-labelledby="developer-media-player-title"
      className="space-y-4"
    >
      <div className="space-y-2">
        <h2 id="developer-media-player-title">Media player</h2>
        <p className="text-muted">
          Play audio, YouTube, and direct-video samples, or add any sample to
          the queue.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="panel space-y-3 p-5 md:p-6">
          <h3 className="font-semibold">Play audio sample</h3>
          <TrackPlayButton track={songAsset.track} />
        </article>
        <article className="panel space-y-3 p-5 md:p-6">
          <h3 className="font-semibold">Play YouTube sample</h3>
          <TrackPlayButton track={testingVideo.track} />
        </article>
        <article className="panel space-y-3 p-5 md:p-6">
          <h3 className="font-semibold">Portrait direct video — Banff</h3>
          <TrackPlayButton track={banffDirectVideoAsset.track} />
        </article>
        <article className="panel space-y-3 p-5 md:p-6">
          <h3 className="font-semibold">Landscape direct video — Calgary</h3>
          <TrackPlayButton track={calgaryDirectVideoAsset.track} />
        </article>
      </div>
    </section>
  )
}
