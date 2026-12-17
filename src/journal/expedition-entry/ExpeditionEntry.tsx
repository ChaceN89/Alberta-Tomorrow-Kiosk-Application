/**
  File: ExpeditionEntry.tsx | Author: Chace Nielson
  Date Created: Nov 5, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render a module's journal summary, recorded entries, and navigation actions.

  Usage:
  - Rendered as a journal page by JournalModal.

  Notes:
  - Entry copy comes from module locales; attachments come from the module journal manifest.
  - Entry completion is derived from the checkpoints the learner has reached.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import type { LearningModule } from '@/modules/types'
import { getModuleOverviewPath } from '@/modules/routes'
import { ExpeditionEntryActions } from './ExpeditionEntryActions'
import { ExpeditionEntryHeader } from './ExpeditionEntryHeader'
import { JournalEntryGroups } from './entries/JournalEntryGroups'
import { buildJournalEntries } from './entries/buildJournalEntries'

type ExpeditionEntryProps = {
  module: LearningModule
  onNavigate: () => void
}

// Connect this module's journal content, saved progress, and media attachments.
export function ExpeditionEntry({ module, onNavigate }: ExpeditionEntryProps) {
  // The overview description and journal entries share the module's localized data.
  const { t: tModule } = useTranslation(module.translationNamespace)
  const { t: tJournal } = useTranslation('journal')
  // Read the progress state used by both the header and entry rows.
  const {
    getExpeditionProgress,
    isEntryComplete,
    isEntryUnlocked,
    isCheckpointReached,
  } = useExpeditionProgress()

  const progress = getExpeditionProgress(module)
  const entries = buildJournalEntries(
    module,
    tModule('journal.entries', { returnObjects: true }),
  )

  return (
    <article className="space-y-5">
      <ExpeditionEntryHeader module={module} progress={progress} />
      <div className="space-y-2">
        <p className="text-muted">{tModule(module.descriptionKey)}</p>
        <Link
          className="inline-flex min-h-11 items-center font-semibold text-pine underline decoration-current underline-offset-4 hover:text-pine-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          to={getModuleOverviewPath(module.id)}
          onClick={onNavigate}
        >
          {tJournal('returnToOverview')}
        </Link>
      </div>
      <JournalEntryGroups
        module={module}
        entries={entries}
        isEntryComplete={isEntryComplete}
        isEntryUnlocked={isEntryUnlocked}
        isCheckpointReached={isCheckpointReached}
      />
      <ExpeditionEntryActions
        moduleId={module.id}
        progress={progress}
        onNavigate={onNavigate}
      />
    </article>
  )
}
