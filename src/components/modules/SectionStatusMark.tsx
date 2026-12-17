/**
  File: SectionStatusMark.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show a section's state at the end of a menu row: a lock, a checkmark, or an X/Y count.

  Usage:
  - Rendered by the expedition menus beside each section label.

  Notes:
  - The visible mark is hidden from assistive technology and replaced by plain spoken text.
  - Sections with nothing to count and nothing locked render nothing.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { CheckIcon } from '@/components/icons/CheckIcon'
import { LockIcon } from '@/components/icons/LockIcon'
import type { ModuleSectionStatus } from '@/modules/moduleSectionStatus'

type SectionStatusMarkProps = {
  status: ModuleSectionStatus
}

export function SectionStatusMark({ status }: SectionStatusMarkProps) {
  const { t } = useTranslation('global')
  const { isLocked, progress } = status

  if (isLocked) {
    return (
      <>
        <LockIcon className="ml-auto size-5 shrink-0" />
        <span className="sr-only">{t('sections.locked')}</span>
      </>
    )
  }

  if (!progress) return null

  if (progress.done >= progress.total) {
    return (
      <>
        <span
          className="ml-auto flex shrink-0 items-center gap-1 text-sm font-semibold text-pine tabular-nums"
          aria-hidden="true"
        >
          <CheckIcon className="size-5" />
          <span>
            {progress.done}/{progress.total}
          </span>
        </span>
        <span className="sr-only">{t('sections.complete')}</span>
      </>
    )
  }

  return (
    <>
      <span
        aria-hidden="true"
        className="ml-auto shrink-0 text-sm font-semibold text-muted tabular-nums"
      >
        {progress.done}/{progress.total}
      </span>
      <span className="sr-only">
        {t('sections.progress', {
          done: progress.done,
          total: progress.total,
        })}
      </span>
    </>
  )
}
