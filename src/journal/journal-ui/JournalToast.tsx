/**
  File: JournalToast.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Show a journal update with its progress mountain and a journal icon action.

  Usage:
  - Rendered by the journal progress notification flow.

  Notes:
  - The action opens the journal directly to the expedition that changed.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { JournalIcon } from '@/components/icons/JournalIcon'
import { ExpeditionPeak } from '@/components/modules/ExpeditionPeak'
import type { ModuleIconComponent } from '@/components/icons/module-icons/types'
import type { ExpeditionProgress } from '@/save-data/expedition-progress'

type JournalToastProps = {
  message: string
  title: string
  moduleIcon: ModuleIconComponent
  progress: ExpeditionProgress
  onViewJournal: () => void
}

export function JournalToast({
  message,
  title,
  moduleIcon,
  progress,
  onViewJournal,
}: JournalToastProps) {
  // translation function
  const { t } = useTranslation('journal')
  const ModuleIcon = moduleIcon

  return (
    <div className="flex w-max min-w-[min(16rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] items-center gap-3">
      <div className="flex min-w-0 grow items-center gap-2">
        <span aria-hidden="true">
          <ModuleIcon className="size-9 shrink-0" />
        </span>
        <div className="min-w-0">
          <p className="font-semibold">{title}</p>
          <p className="text-sm text-muted">{message}</p>
        </div>
      </div>
      <ExpeditionPeak progress={progress} className="size-10 shrink-0" />
      <button
        type="button"
        className="button-secondary size-12 shrink-0 rounded-full p-0"
        aria-label={t('viewJournalFor', { title })}
        onClick={onViewJournal}
      >
        <JournalIcon className="size-10" />
      </button>
    </div>
  )
}
