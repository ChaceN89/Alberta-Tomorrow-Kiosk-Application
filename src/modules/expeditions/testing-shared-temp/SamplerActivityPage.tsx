/**
  File: SamplerActivityPage.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show every media sample a testing module defines and optionally let the tester finish the activity.
  - Reuses the journal's media list so every media tool reaches its checkpoints.

  Usage:
  - Wrapped by each testing module's activity page with its own namespace and finish checkpoint.

  Notes:
  - Dev-only sample page; real modules supply their own custom activity here.
  - Copy comes from the module namespace under activity.title, activity.description, and activity.finish.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { ModuleNotFound } from '@/components/modules/ModuleNotFound'
import { JournalEntryMediaList } from '@/journal/expedition-entry/entries/JournalEntryMediaList'
import type { LocalizedJournalEntry } from '@/journal/expedition-entry/entries/types'
import { buildJournalEntries } from '@/journal/expedition-entry/entries/buildJournalEntries'
import { visibleModules } from '@/modules/registry'
import { getModuleOverviewPath } from '@/modules/routes'
import type {
  ModuleActivityProps,
  ModuleTranslationNamespace,
} from '@/modules/types'

type SamplerActivityPageProps = ModuleActivityProps & {
  namespace: ModuleTranslationNamespace
  finishCheckpointId?: string // Adds a finish button that reaches this checkpoint.
}

export function SamplerActivityPage({
  moduleId,
  namespace,
  finishCheckpointId,
  isCheckpointReached,
  reachCheckpoint,
}: SamplerActivityPageProps) {
  const { i18n } = useTranslation()
  const t = (key: string) => i18n.t(key, { ns: namespace, defaultValue: key })
  const module = visibleModules.find((entry) => entry.id === moduleId)

  if (!module) return <ModuleNotFound />

  const mediaEntries = buildJournalEntries(
    module,
    i18n.t('journal.entries', {
      ns: namespace,
      returnObjects: true,
    }) as unknown as LocalizedJournalEntry[],
  ).filter((entry) => entry.media.length > 0)
  const isFinished =
    finishCheckpointId !== undefined && isCheckpointReached(finishCheckpointId)

  return (
    <section aria-labelledby="activity-title" className="w-full space-y-6">
      <div className="max-w-3xl space-y-4">
        <p className="font-semibold text-pine">{t('category')}</p>
        <h1 id="activity-title">{t('activity.title')}</h1>
        <p className="text-lg text-muted">{t('activity.description')}</p>
      </div>
      {mediaEntries.map((entry) => (
        <div key={entry.id} className="panel space-y-3">
          <h2>{entry.title}</h2>
          <JournalEntryMediaList
            entry={entry}
            media={entry.media}
            module={module}
            alignment="left"
          />
        </div>
      ))}
      {finishCheckpointId !== undefined && (
        <div className="panel space-y-4">
          <h2>{t('activity.finish.heading')}</h2>
          <button
            type="button"
            className="button"
            disabled={isFinished}
            onClick={() => reachCheckpoint(finishCheckpointId)}
          >
            {t(isFinished ? 'activity.finish.done' : 'activity.finish.button')}
          </button>
        </div>
      )}
      <Link to={getModuleOverviewPath(moduleId)} className="button-secondary">
        {t('backToOverview')}
      </Link>
    </section>
  )
}
