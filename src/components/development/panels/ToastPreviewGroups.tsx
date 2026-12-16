/**
  File: ToastPreviewGroups.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Preview status, notification, and journal toasts without changing saved data.

  Usage:
  - Rendered by ApplicationPreviewsPanel.

  Notes:
  - Closing the panel clears only its preview toasts, including loading spinners.
 */

// React
import { useEffect } from 'react'

// Notifications
import { toast } from 'react-hot-toast'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import {
  NOTIFICATION_TOASTER_ID,
  STATUS_TOASTER_ID,
} from '@/components/toasts/toasterIds'
import { FoxesModuleIcon } from '@/components/icons/module-icons/FoxesModuleIcon'
import { JournalToast } from '@/journal/journal-ui/JournalToast'

type ToastPreviewGroupsProps = {
  openJournal: () => void
}

const STATUS_PREVIEW_IDS = {
  loading: 'dev-preview-status-loading',
  success: 'dev-preview-status-success',
  error: 'dev-preview-status-error',
} as const

const NOTIFICATION_PREVIEW_IDS = {
  success: 'dev-preview-notification-success',
  error: 'dev-preview-notification-error',
} as const

const JOURNAL_PREVIEWS = [
  {
    id: 'dev-preview-journal-started',
    label: 'Expedition started',
    messageKey: 'toastStarted',
    title: 'Sample expedition',
    progress: { completed: 0, total: 5, status: 'inProgress' },
  },
  {
    id: 'dev-preview-journal-updated',
    label: 'Checkpoint recorded',
    messageKey: 'toastUpdated',
    title: 'Sample expedition',
    progress: { completed: 2, total: 5, status: 'inProgress' },
  },
  {
    id: 'dev-preview-journal-completed',
    label: 'Expedition completed',
    messageKey: 'toastCompleted',
    title: 'Sample expedition',
    progress: { completed: 5, total: 5, status: 'complete' },
  },
  {
    id: 'dev-preview-journal-long-title',
    label: 'Long expedition title',
    messageKey: 'toastUpdated',
    title: "Exploring Alberta's landscapes, wildlife, and natural history",
    progress: { completed: 4, total: 5, status: 'inProgress' },
  },
] as const

function clearPreviewToasts() {
  for (const id of Object.values(STATUS_PREVIEW_IDS)) {
    toast.dismiss(id, STATUS_TOASTER_ID)
  }
  for (const id of [
    ...Object.values(NOTIFICATION_PREVIEW_IDS),
    ...JOURNAL_PREVIEWS.map((preview) => preview.id),
  ]) {
    toast.dismiss(id, NOTIFICATION_TOASTER_ID)
  }
}

const neutralButtonClass = 'button-secondary min-w-0 px-2 py-2 text-xs'
const positiveButtonClass = 'button min-w-0 px-2 py-2 text-xs'
const destructiveButtonClass = 'button-danger min-w-0 px-2 py-2 text-xs'

export function ToastPreviewGroups({ openJournal }: ToastPreviewGroupsProps) {
  const { t: tJournal } = useTranslation('journal')

  useEffect(() => clearPreviewToasts, [])

  return (
    <div className="mt-4 space-y-3">
      <p className="text-sm text-muted">
        Examples only: no progress is saved. The journal action opens your
        existing journal.
      </p>
      <details className="rounded-xl border border-line p-3">
        <summary className="cursor-pointer font-semibold">Status toast</summary>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            className={neutralButtonClass}
            onClick={() =>
              toast.loading('Loading a sample expedition…', {
                id: STATUS_PREVIEW_IDS.loading,
                toasterId: STATUS_TOASTER_ID,
              })
            }
          >
            Loading
          </button>
          <button
            type="button"
            className={positiveButtonClass}
            onClick={() =>
              toast.success('Sample expedition is ready.', {
                id: STATUS_PREVIEW_IDS.success,
                toasterId: STATUS_TOASTER_ID,
              })
            }
          >
            Success
          </button>
          <button
            type="button"
            className={destructiveButtonClass}
            onClick={() =>
              toast.error('Sample expedition failed to load.', {
                id: STATUS_PREVIEW_IDS.error,
                toasterId: STATUS_TOASTER_ID,
              })
            }
          >
            Error
          </button>
        </div>
      </details>
      <details className="rounded-xl border border-line p-3">
        <summary className="cursor-pointer font-semibold">
          Notification toast
        </summary>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            className={positiveButtonClass}
            onClick={() =>
              toast.success('This is a sample notification.', {
                id: NOTIFICATION_PREVIEW_IDS.success,
                toasterId: NOTIFICATION_TOASTER_ID,
              })
            }
          >
            Success
          </button>
          <button
            type="button"
            className={destructiveButtonClass}
            onClick={() =>
              toast.error('This sample notification reports an error.', {
                id: NOTIFICATION_PREVIEW_IDS.error,
                toasterId: NOTIFICATION_TOASTER_ID,
              })
            }
          >
            Error
          </button>
        </div>
      </details>
      <details className="rounded-xl border border-line p-3">
        <summary className="cursor-pointer font-semibold">
          Journal notifications
        </summary>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {JOURNAL_PREVIEWS.map((preview) => (
            <button
              key={preview.id}
              type="button"
              className={neutralButtonClass}
              onClick={() =>
                toast(
                  (notification) => (
                    <JournalToast
                      message={tJournal(preview.messageKey)}
                      title={preview.title}
                      moduleIcon={FoxesModuleIcon}
                      progress={preview.progress}
                      onViewJournal={() => {
                        openJournal()
                        toast.dismiss(notification.id, NOTIFICATION_TOASTER_ID)
                      }}
                    />
                  ),
                  { id: preview.id, toasterId: NOTIFICATION_TOASTER_ID },
                )
              }
            >
              {preview.label}
            </button>
          ))}
        </div>
      </details>
      <button
        type="button"
        className="button-secondary w-full"
        onClick={clearPreviewToasts}
      >
        Clear preview toasts
      </button>
    </div>
  )
}
