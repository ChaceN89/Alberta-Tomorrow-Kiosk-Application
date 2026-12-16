/**
  File: ListenSection.tsx | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Show the wildlife expedition's listening clips and their required journal steps.
  - Playback callbacks record the configured start and finish steps.

  Usage:
  - Rendered in the wildlife module activity page.

  Notes:
  - The video still uses its own standalone completion checkpoint.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { TrackPlayButton } from '@/module-tools/media-player/components/TrackPlayButton'
import type {
  ModuleActivityProps,
  ModuleCheckpointProps,
} from '@/modules/types'
import { getPreloadedFoxAudioSource } from '@/modules/testing-foxes-of-alberta/loading/audioCache'
import { foxesVideoFinishedCheckpoint } from '@/modules/testing-foxes-of-alberta/journal/checkpoints'
import { foxesOfAlbertaTracks } from '@/modules/testing-foxes-of-alberta/data/audio'
import { foxesOfAlbertaVideo } from '@/modules/testing-foxes-of-alberta/data/videos'

type ListenSectionProps = ModuleCheckpointProps &
  Pick<
    ModuleActivityProps,
    'recordJournalEntryStep' | 'isJournalEntryStepComplete'
  >

export function ListenSection({
  completedCheckpoints,
  completeCheckpoint,
  recordJournalEntryStep,
  isJournalEntryStepComplete,
}: ListenSectionProps) {
  const { t } = useTranslation('wildlifeFinder')

  return (
    <section aria-labelledby="listen-title" className="space-y-4">
      <h2 id="listen-title">{t('listen.heading')}</h2>
      <p className="text-muted">{t('listen.description')}</p>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {foxesOfAlbertaTracks.map((track) => {
          const steps = [
            ...('startStepId' in track
              ? ([['started', track.startStepId]] as const)
              : []),
            ...('endStepId' in track
              ? ([['finished', track.endStepId]] as const)
              : []),
          ]

          return (
            <li
              key={track.asset.track.id}
              className="panel flex flex-col gap-4 p-5 md:p-6"
            >
              <div className="space-y-1">
                <h3 className="text-xl font-semibold">
                  {t(`listen.tracks.${track.key}.title`)}
                </h3>
                <p className="text-muted">
                  {t(`listen.tracks.${track.key}.description`)}
                </p>
              </div>
              <ul className="space-y-1 text-sm">
                {steps.map(([step, stepId]) => {
                  const isDone = isJournalEntryStepComplete(stepId)

                  return (
                    <li
                      key={step}
                      className={`flex items-center gap-2 ${
                        isDone ? 'font-semibold text-pine' : 'text-muted'
                      }`}
                    >
                      <span aria-hidden="true">{isDone ? '✓' : '○'}</span>
                      {t(`listen.steps.${step}`)}
                      <span className="sr-only">
                        {t(
                          isDone ? 'listen.status.done' : 'listen.status.todo',
                        )}
                      </span>
                    </li>
                  )
                })}
              </ul>
              <div>
                <TrackPlayButton
                  track={{
                    ...track.asset.track,
                    src: getPreloadedFoxAudioSource(track.asset.track.src),
                    title: t(`listen.tracks.${track.key}.title`),
                    subtitle: t('title'),
                  }}
                  onStart={
                    'startStepId' in track
                      ? () => recordJournalEntryStep(track.startStepId)
                      : undefined
                  }
                  onEnd={
                    'endStepId' in track
                      ? () => recordJournalEntryStep(track.endStepId)
                      : undefined
                  }
                />
              </div>
            </li>
          )
        })}
      </ul>
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">{t('listen.videoHeading')}</h3>
        <article className="panel flex flex-col gap-4 p-5 md:p-6">
          <img
            src={
              foxesOfAlbertaVideo.track.type === 'youtube'
                ? foxesOfAlbertaVideo.track.coverArt
                : undefined
            }
            alt=""
            className="aspect-video w-full rounded-lg object-cover"
          />
          <div className="space-y-1">
            <h4 className="text-xl font-semibold">{t('listen.videoTitle')}</h4>
            <p className="text-muted">{t('listen.videoDescription')}</p>
          </div>
          <ul className="space-y-1 text-sm">
            <li
              className={`flex items-center gap-2 ${
                completedCheckpoints.includes(foxesVideoFinishedCheckpoint)
                  ? 'font-semibold text-pine'
                  : 'text-muted'
              }`}
            >
              <span aria-hidden="true">
                {completedCheckpoints.includes(foxesVideoFinishedCheckpoint)
                  ? '✓'
                  : '○'}
              </span>
              {t('listen.videoFinished')}
              <span className="sr-only">
                {t(
                  completedCheckpoints.includes(foxesVideoFinishedCheckpoint)
                    ? 'listen.status.done'
                    : 'listen.status.todo',
                )}
              </span>
            </li>
          </ul>
          <TrackPlayButton
            track={foxesOfAlbertaVideo.track}
            onEnd={() => completeCheckpoint(foxesVideoFinishedCheckpoint)}
          />
        </article>
      </div>
    </section>
  )
}
