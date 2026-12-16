/**
  File: ApplicationPreviewsPanel.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Preview startup and activity loading/error screens on demand.

  Usage:
  - Shared and app-state UI is imported by app or feature flows.

  Notes:
  - None.
 */

// Application code
import { useJournal } from '@/journal/context/useJournal'
import { DevPanel } from './DevPanel'
import type { ApplicationPreviewKind } from './ApplicationPreview'
import { ToastPreviewGroups } from './ToastPreviewGroups'

type ApplicationPreviewsPanelProps = {
  onClose: () => void
  onPreview: (kind: ApplicationPreviewKind) => void
}

export function ApplicationPreviewsPanel({
  onClose,
  onPreview,
}: ApplicationPreviewsPanelProps) {
  const { openJournal } = useJournal()

  return (
    <DevPanel title="Application previews" onBack={onClose}>
      <p className="mb-3 text-sm text-muted">
        Preview common startup and activity loading and error screens in an
        overlay without changing the running application.
      </p>
      <section aria-labelledby="dev-startup-previews" className="space-y-2">
        <h3 id="dev-startup-previews" className="font-semibold text-muted">
          Startup
        </h3>
        <div className="grid gap-2">
          <button
            type="button"
            className="button-secondary w-full"
            onClick={() => onPreview('startupLoading')}
          >
            Preview startup splash
          </button>
          <button
            type="button"
            className="button-secondary w-full"
            onClick={() => onPreview('startupError')}
          >
            Preview startup error
          </button>
        </div>
      </section>
      <section
        aria-labelledby="dev-activity-previews"
        className="mt-4 space-y-2"
      >
        <h3 id="dev-activity-previews" className="font-semibold text-muted">
          Activity
        </h3>
        <div className="grid gap-2">
          <button
            type="button"
            className="button-secondary w-full"
            onClick={() => onPreview('activityLoading')}
          >
            Preview expedition loading
          </button>
          <button
            type="button"
            className="button-secondary w-full"
            onClick={() => onPreview('activityError')}
          >
            Preview expedition error
          </button>
        </div>
      </section>
      <ToastPreviewGroups openJournal={openJournal} />
    </DevPanel>
  )
}
