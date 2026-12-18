/**
  File: StopTrackingExpeditionDialog.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Ask the learner to confirm before an expedition stops being offered for continuing.

  Usage:
  - Rendered by ContinueExpedition; the parent owns the open state and stop-tracking action.

  Notes:
  - Stopping tracking only forgets where the learner left off; journal progress is kept.
  - Closing the dialog any way other than confirming leaves the expedition untouched.
 */

// React
import { useEffect, useId, useRef } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

type StopTrackingExpeditionDialogProps = {
  expeditionTitle: string
  isOpen: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function StopTrackingExpeditionDialog({
  expeditionTitle,
  isOpen,
  onCancel,
  onConfirm,
}: StopTrackingExpeditionDialogProps) {
  const { t } = useTranslation('home')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) dialog.showModal()
    else if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="confirmation-dialog"
      onCancel={onCancel}
      onClose={onCancel}
    >
      <div className="space-y-4 p-6">
        <h2 id={titleId}>{t('continue.stopTrackingTitle')}</h2>
        <p id={descriptionId}>
          {t('continue.stopTrackingDescription', { module: expeditionTitle })}
        </p>
        <div className="flex flex-wrap justify-end gap-3">
          <button type="button" className="button-secondary" onClick={onCancel}>
            {t('continue.stopTrackingCancel')}
          </button>
          <button type="button" className="button-danger" onClick={onConfirm}>
            {t('continue.stopTrackingConfirm')}
          </button>
        </div>
      </div>
    </dialog>
  )
}
