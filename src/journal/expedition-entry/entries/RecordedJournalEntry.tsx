/**
  File: RecordedJournalEntry.tsx | Author: Chace Nielson
  Date Created: Nov 5, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render an unlocked entry with its media, progress, and discovered details.

  Usage:
  - Rendered as an item in JournalEntryGroups.

  Notes:
  - Attachments are rendered from the module's journal manifest.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type { LearningModule } from '@/modules/types'
import { JournalEntryMediaList } from './JournalEntryMediaList'
import { JournalEntrySteps } from './JournalEntrySteps'
import type { JournalEntry } from './types'

type RecordedJournalEntryProps = {
  entry: JournalEntry
  module: LearningModule
  isInSection: boolean
  isComplete: boolean
  isCheckpointReached: (moduleId: string, checkpointId: string) => boolean
}

// Show an unlocked entry with its media, progress, and discovered details.
export function RecordedJournalEntry({
  entry,
  module,
  isInSection,
  isComplete,
  isCheckpointReached,
}: RecordedJournalEntryProps) {
  // The status labels are shared across all module journals.
  const { t } = useTranslation('journal')
  const { i18n } = useTranslation()
  const discoveredDetails = entry.discoveries.filter((discovery) =>
    isCheckpointReached(module.id, discovery.id),
  )
  const foundRequiredDiscoveryCount = entry.requiredDiscoveries.filter((id) =>
    isCheckpointReached(module.id, id),
  ).length
  const completedSteps = entry.requiredSteps.filter((stepId) =>
    isCheckpointReached(module.id, stepId),
  ).length
  // Tracks with checkpoints are shown beside their steps; without steps they stay with the other media.
  const mediaAttachments = entry.media.filter(
    (media) =>
      media.type !== 'track' ||
      media.checkpoints === undefined ||
      entry.steps.length === 0,
  )
  const mediaOnRight = mediaAttachments.slice(0, 2)
  const mediaBelow = mediaAttachments.slice(2)

  return (
    <li className="rounded-xl border border-pine/40 bg-canvas p-4">
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 flex-1 basis-64">
          <p
            className={`text-sm font-semibold ${isComplete ? 'text-pine' : 'text-muted'}`}
          >
            {isComplete && <span aria-hidden="true">✓ </span>}
            {t(isComplete ? 'recorded' : 'status.inProgress')}
          </p>
          {isInSection ? (
            <h6 className="font-semibold">{entry.title}</h6>
          ) : (
            <h5 className="font-semibold">{entry.title}</h5>
          )}
          <p className="text-muted">{entry.summary}</p>
          {entry.requiredDiscoveries.length > 0 && (
            <p
              role="status"
              aria-live="polite"
              className="mt-2 text-sm font-medium text-pine"
            >
              {t('discoveryProgress', {
                found: foundRequiredDiscoveryCount,
                total: entry.requiredDiscoveries.length,
              })}
            </p>
          )}
          {discoveredDetails.length > 0 && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
              {discoveredDetails.map((discovery) => (
                <li key={discovery.id}>
                  {i18n.t(discovery.description, {
                    ns: module.translationNamespace,
                    defaultValue: discovery.description,
                  })}
                </li>
              ))}
            </ul>
          )}
          {entry.stepProgressType === 'quiz' && (
            <p
              role="status"
              aria-live="polite"
              className="mt-2 text-sm font-medium text-pine"
            >
              {t('quizAnswersProgress', {
                correct: completedSteps,
                total: entry.requiredSteps.length,
              })}
            </p>
          )}
          {entry.steps.length > 0 && (
            <div className="mt-3 space-y-3">
              <p
                role="status"
                aria-live="polite"
                className="text-sm font-medium text-pine"
              >
                {t('entryStepsProgress', {
                  completed: completedSteps,
                  total: entry.requiredSteps.length,
                })}
              </p>
              <JournalEntrySteps
                entry={entry}
                moduleId={module.id}
                isCheckpointReached={isCheckpointReached}
              />
            </div>
          )}
        </div>
        {mediaOnRight.length > 0 && (
          <JournalEntryMediaList
            entry={entry}
            media={mediaOnRight}
            module={module}
            alignment="right"
          />
        )}
      </div>
      {mediaBelow.length > 0 && (
        <JournalEntryMediaList
          entry={entry}
          media={mediaBelow}
          module={module}
          alignment="left"
          className="mt-4"
        />
      )}
    </li>
  )
}
