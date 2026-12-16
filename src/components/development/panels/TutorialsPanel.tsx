/**
  File: TutorialsPanel.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Developer controls to reset or restart the first-visit tutorial.

  Usage:
  - Shared and app-state UI is imported by app or feature flows.

  Notes:
  - None.
 */

// Notifications
import { toast } from 'react-hot-toast'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { NOTIFICATION_TOASTER_ID } from '@/components/toasts/toasterIds'
import { useTutorial } from '@/tutorials/useTutorial'
import { DevPanel } from './DevPanel'

type TutorialsPanelProps = {
  onClose: () => void
  onTutorialStarted: () => void
  onCompleteBaseCampTutorial: () => void
}

export function TutorialsPanel({
  onClose,
  onTutorialStarted,
  onCompleteBaseCampTutorial,
}: TutorialsPanelProps) {
  const { t } = useTranslation('development')
  const { resetFlag, restartTutorial } = useTutorial()

  return (
    <DevPanel title={t('tutorials')} onBack={onClose}>
      <p className="mb-3 text-sm text-muted">{t('tutorialsDescription')}</p>
      <div className="space-y-4">
        <section
          aria-labelledby="dev-base-camp-tutorial-heading"
          className="space-y-2"
        >
          <h3
            id="dev-base-camp-tutorial-heading"
            className="font-semibold text-muted"
          >
            {t('baseCampTutorialGroup')}
          </h3>
          <div className="grid gap-2">
            <button
              type="button"
              className="button-secondary w-full"
              onClick={() => {
                restartTutorial()
                onTutorialStarted()
              }}
            >
              {t('startTutorial')}
            </button>
            <button
              type="button"
              className="button-danger w-full"
              onClick={() => {
                resetFlag()
                toast(t('baseCampTutorialFlagReset'), {
                  toasterId: NOTIFICATION_TOASTER_ID,
                })
              }}
            >
              {t('resetTutorialFlag')}
            </button>
            <button
              type="button"
              className="button w-full"
              onClick={onCompleteBaseCampTutorial}
            >
              {t('completeBaseCampTutorial')}
            </button>
          </div>
        </section>
      </div>
    </DevPanel>
  )
}
