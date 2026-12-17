/**
  File: LauncherItem.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show one launcher destination as a row with its type, name, description, and action.

  Usage:
  - Rendered inside ModuleLauncherSections for every explore, activity, fieldwork, and quiz item.

  Notes:
  - Rows sit inside LauncherList, which draws one shared box and lays them out in two columns on wide screens.
  - A locked item disables its action and lists its missing checkpoints in the same row.
  - Items that wait for module assets stay inert until isReady is true.
 */

// React
import type { ReactNode } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import type { LearningModule } from '@/modules/types'
import type { ModuleDestination } from '@/modules/destination'
import { getDestinationPath } from '@/modules/routes'
import { getMissingCheckpoints } from '@/modules/destinationRequirements'
import type { ModuleSectionId } from '@/modules/moduleSections'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { LockIcon } from '@/components/icons/LockIcon'
import type { ModuleSectionProgress } from '@/modules/moduleSectionStatus'
import { SectionStatusMark } from './SectionStatusMark'
import { MissingCheckpointList } from './MissingCheckpointList'
import { ModuleSectionIcon } from './ModuleSectionIcon'

export type LauncherItemType = 'explore' | 'activity' | 'fieldwork' | 'quiz'

type LauncherItemProps = {
  module: LearningModule
  type: LauncherItemType
  title: string
  description?: string
  destination: ModuleDestination
  progress?: ModuleSectionProgress // X/Y count, or a check when finished; omit for nothing.
  isReady: boolean // False while the module is still preparing and this item needs it.
}

const iconSections: Record<LauncherItemType, ModuleSectionId> = {
  explore: 'explore',
  activity: 'activity',
  fieldwork: 'fieldwork',
  quiz: 'quizzes',
}

// One shared white box that holds every launcher row in a two-column grid.
export function LauncherList({ children }: { children: ReactNode }) {
  return <ul className="panel grid gap-4 lg:grid-cols-2">{children}</ul>
}

export function LauncherItem({
  module,
  type,
  title,
  description,
  destination,
  progress,
  isReady,
}: LauncherItemProps) {
  const { t } = useTranslation('global')
  const { isCheckpointReached } = useExpeditionProgress()
  const missing = getMissingCheckpoints(module, destination, (id) =>
    isCheckpointReached(module.id, id),
  )
  const isLocked = missing.length > 0
  const actionLabel = t(`launcher.actions.${type}`)
  const actionClassName = 'button shrink-0 gap-2'

  return (
    <li className="space-y-3 rounded-xl border border-line p-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 flex-1 basis-80 items-center gap-5">
          <ModuleSectionIcon
            section={iconSections[type]}
            className="size-12 shrink-0 text-pine"
          />
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2 text-sm font-semibold text-pine">
              <p>{t(`launcher.types.${type}`)}</p>
              <SectionStatusMark status={{ isLocked: false, progress }} />
            </div>
            <h2 className="text-xl">{title}</h2>
            {description && <p className="text-muted">{description}</p>}
          </div>
        </div>
        {isLocked ? (
          <button
            type="button"
            className={actionClassName}
            disabled
            aria-label={t('launcher.lockedItem', { label: title })}
          >
            <LockIcon />
            {actionLabel}
          </button>
        ) : isReady ? (
          <Link
            className={actionClassName}
            to={getDestinationPath(module.id, destination)}
            aria-label={`${actionLabel}: ${title}`}
          >
            {actionLabel}
          </Link>
        ) : (
          <button type="button" className={actionClassName} disabled>
            {actionLabel}
          </button>
        )}
      </div>
      {isLocked && (
        <div className="space-y-1">
          <p className="text-sm font-semibold text-muted">
            {t('launcher.requires')}
          </p>
          <MissingCheckpointList module={module} checkpointIds={missing} />
        </div>
      )}
    </li>
  )
}
