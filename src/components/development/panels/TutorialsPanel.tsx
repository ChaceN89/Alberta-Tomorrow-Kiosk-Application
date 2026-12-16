/**
  File: TutorialsPanel.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Developer controls to reset or restart the first-visit tutorial.

  Usage:
  - Shared and app-state UI is imported by app or feature flows.

  Notes:
  - None.
 */

// Notifications
import { toast } from 'react-hot-toast'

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
  const { resetFlag, restartTutorial } = useTutorial()

  return (
    <DevPanel title="Tutorials" onBack={onClose}>
      <p className="mb-3 text-sm text-muted">
        Start, complete, or reset the Base Camp tutorial. Its completion stays
        in this browser and does not change your account profile.
      </p>
      <div className="space-y-4">
        <section
          aria-labelledby="dev-base-camp-tutorial-heading"
          className="space-y-2"
        >
          <h3
            id="dev-base-camp-tutorial-heading"
            className="font-semibold text-muted"
          >
            Base Camp tutorial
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
              Start this tutorial
            </button>
            <button
              type="button"
              className="button-danger w-full"
              onClick={() => {
                resetFlag()
                toast(
                  'Base Camp tutorial flag reset. Reload the page or use Start this tutorial to run it.',
                  {
                    toasterId: NOTIFICATION_TOASTER_ID,
                  },
                )
              }}
            >
              Reset Base Camp tutorial flag
            </button>
            <button
              type="button"
              className="button w-full"
              onClick={onCompleteBaseCampTutorial}
            >
              Mark Base Camp tutorial complete
            </button>
          </div>
        </section>
      </div>
    </DevPanel>
  )
}
