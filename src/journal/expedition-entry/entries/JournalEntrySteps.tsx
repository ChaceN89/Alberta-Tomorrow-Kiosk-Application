/**
  File: JournalEntrySteps.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render journal steps beside the media controls that record them.

  Usage:
  - Used by RecordedJournalEntry when a journal entry declares required steps.

  Notes:
  - A single track can be associated with multiple related steps.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { MusicNoteIcon } from '@/components/icons/MusicNoteIcon'
import { VideoIcon } from '@/components/icons/VideoIcon'
import { TrackPlayButton } from '@/module-tools/media-player/components/TrackPlayButton'
import type { TrackMediaAssetDefinition } from '@/modules/types'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import type { JournalEntry } from './types'

type TrackWithJournalSteps = TrackMediaAssetDefinition & {
  journalSteps: NonNullable<TrackMediaAssetDefinition['journalSteps']>
}

type JournalEntryStepsProps = {
  entry: JournalEntry
  moduleId: string
  isJournalEntryStepComplete: (moduleId: string, stepId: string) => boolean
}

export function JournalEntrySteps({
  entry,
  moduleId,
  isJournalEntryStepComplete,
}: JournalEntryStepsProps) {
  const { t } = useTranslation('journal')
  const { recordJournalEntryStep } = useExpeditionProgress()
  const stepTracks = entry.media.filter(
    (media): media is TrackWithJournalSteps =>
      media.type === 'track' && media.journalSteps !== undefined,
  )
  const associatedStepIds = new Set(
    stepTracks.flatMap(({ journalSteps }) =>
      [journalSteps.onStart, journalSteps.onEnd].filter(
        (stepId): stepId is string => stepId !== undefined,
      ),
    ),
  )
  const unattachedSteps = entry.steps.filter(
    (step) => !associatedStepIds.has(step.id),
  )

  const renderStep = (step: JournalEntry['steps'][number]) => {
    const isComplete = isJournalEntryStepComplete(moduleId, step.id)

    return (
      <li key={step.id} className="flex items-start gap-2">
        <span aria-hidden="true" className="font-semibold text-pine">
          {isComplete ? '✓' : '○'}
        </span>
        <div>
          <p className="font-medium">{step.title}</p>
          <p className="text-sm text-muted">{step.summary}</p>
          <span className="sr-only">
            {t(isComplete ? 'entryStepRecorded' : 'entryStepInProgress')}
          </span>
        </div>
      </li>
    )
  }

  return (
    <ul className="space-y-3">
      {stepTracks.map((track) => {
        const journalSteps = track.journalSteps
        const startStepId = journalSteps.onStart
        const endStepId = journalSteps.onEnd
        const trackStepIds = [startStepId, endStepId].filter(
          (stepId): stepId is string => stepId !== undefined,
        )
        const relatedSteps = entry.steps.filter((step) =>
          trackStepIds.includes(step.id),
        )

        return (
          <li
            key={track.track.id}
            className="flex flex-wrap items-start justify-between gap-4"
          >
            <ul className="min-w-0 flex-1 space-y-2">
              {relatedSteps.map(renderStep)}
            </ul>
            <div className="relative w-fit shrink-0 pt-4">
              <span
                aria-hidden="true"
                className="absolute -top-4 -right-4 text-pine"
              >
                {track.track.type === 'audio' ? (
                  <MusicNoteIcon className="size-8" />
                ) : (
                  <VideoIcon className="size-8" />
                )}
              </span>
              <TrackPlayButton
                track={track.track}
                onStart={
                  startStepId
                    ? () => recordJournalEntryStep(moduleId, startStepId)
                    : undefined
                }
                onEnd={
                  endStepId
                    ? () => recordJournalEntryStep(moduleId, endStepId)
                    : undefined
                }
              />
            </div>
          </li>
        )
      })}
      {unattachedSteps.map(renderStep)}
    </ul>
  )
}
