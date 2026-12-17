/**
  File: ModuleCard.tsx | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show expedition details, progress, and actions in the home list.

  Usage:
  - Module shared UI is used by module pages.

  Notes:
  - The action uses a forward arrow to distinguish navigation from progress controls.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { useJournal } from '@/journal/context/useJournal'
import { JournalIcon } from '@/components/icons/JournalIcon'
import { Tooltip } from '@/components/shared/Tooltip'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { modules } from '@/modules/registry'
import { getModuleOverviewPath } from '@/modules/routes'
import { ExpeditionPeak, ExpeditionStatusText } from './ExpeditionPeak'

type ModuleCardProps = {
  module: (typeof modules)[number]
}

export function ModuleCard({ module }: ModuleCardProps) {
  const { t: tModule } = useTranslation(module.translationNamespace)
  const { t: tHome } = useTranslation('home')
  const { t: tJournal } = useTranslation('journal')
  const { getExpeditionProgress } = useExpeditionProgress()
  const { openJournal } = useJournal()
  const progress = getExpeditionProgress(module)
  const title = tModule('title')
  const ModuleIcon = module.icon

  return (
    <li className="panel flex flex-col gap-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <ModuleIcon className="size-12 shrink-0 text-pine" />
          <div className="flex flex-wrap gap-3 text-sm font-semibold text-pine">
            <span>{tModule('category')}</span>
            <span>
              {tHome('moduleDuration', { count: module.estimatedMinutes })}
            </span>
          </div>
        </div>
        <ExpeditionPeak progress={progress} className="size-12" />
      </div>
      <h2>{title}</h2>
      <p className="grow text-muted">{tModule('description')}</p>
      <p className="text-sm font-semibold text-muted">
        <ExpeditionStatusText progress={progress} />
      </p>
      <div className="flex flex-wrap gap-3">
        <Link className="button gap-2" to={getModuleOverviewPath(module.id)}>
          {tHome('exploreModule')}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
        {progress.status !== 'notStarted' && (
          <Tooltip text={tJournal('viewJournalFor', { title })}>
            <button
              type="button"
              className="button-secondary size-12 shrink-0 p-0"
              aria-label={tJournal('viewJournalFor', { title })}
              onClick={() => openJournal(module.id)}
            >
              <JournalIcon />
            </button>
          </Tooltip>
        )}
      </div>
    </li>
  )
}
