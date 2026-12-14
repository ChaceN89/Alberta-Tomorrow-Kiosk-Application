/**
  File: RecordedJournalEntry.tsx | Author: Chace Nielson
  Date Created: Nov 5, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render a recorded entry with its media and discovered optional details.

  Usage:
  - Rendered as an item in JournalEntryGroups.

  Notes:
  - Attachments are rendered from the module's journal manifest.
 */
import { useTranslation } from 'react-i18next'
import type { LearningModule } from '@/modules/types'
import { JournalEntryMediaList } from './JournalEntryMediaList'
import type { JournalEntry } from './types'

type RecordedJournalEntryProps = {
  entry: JournalEntry
  module: LearningModule
  isInSection: boolean
  isJournalDiscoveryComplete: (moduleId: string, discoveryId: string) => boolean
}

// Show a completed entry with its optional media and module-specific action.
export function RecordedJournalEntry({
  entry,
  module,
  isInSection,
  isJournalDiscoveryComplete,
}: RecordedJournalEntryProps) {
  // The recorded label is shared across all module journals.
  const { t } = useTranslation('journal')
  const { i18n } = useTranslation()
  const discoveredDetails = entry.discoveries.filter((discovery) =>
    isJournalDiscoveryComplete(module.id, discovery.id),
  )
  const mediaOnRight = entry.media.slice(0, 2)
  const mediaBelow = entry.media.slice(2)

  return (
    <li className="rounded-xl border border-pine/40 bg-canvas p-4">
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 flex-1 basis-64">
          <p className="text-sm font-semibold text-pine">
            <span aria-hidden="true">✓ </span>
            {t('recorded')}
          </p>
          {isInSection ? (
            <h6 className="font-semibold">{entry.title}</h6>
          ) : (
            <h5 className="font-semibold">{entry.title}</h5>
          )}
          <p className="text-muted">{entry.summary}</p>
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
