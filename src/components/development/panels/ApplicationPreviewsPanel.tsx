/**
  File: ApplicationPreviewsPanel.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Preview startup and activity loading/error screens on demand.

  Usage:
  - Shared and app-state UI is imported by app or feature flows.

  Notes:
  - None.
 */

// React
import { useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useJournal } from '@/journal/context/useJournal'
import { DevPanel } from './DevPanel'
import {
  ApplicationPreview,
  type ApplicationPreviewKind,
} from './ApplicationPreview'
import { ToastPreviewGroups } from './ToastPreviewGroups'

type ApplicationPreviewsPanelProps = {
  onClose: () => void
}

export function ApplicationPreviewsPanel({
  onClose,
}: ApplicationPreviewsPanelProps) {
  const { t } = useTranslation('development')
  const { openJournal } = useJournal()
  const [previewKind, setPreviewKind] = useState<ApplicationPreviewKind | null>(
    null,
  )

  return (
    <>
      <DevPanel title={t('applicationPreviews')} onBack={onClose}>
        <p className="mb-3 text-sm text-muted">
          {t('applicationPreviewsDescription')}
        </p>
        <section aria-labelledby="dev-startup-previews" className="space-y-2">
          <h3 id="dev-startup-previews" className="font-semibold text-muted">
            {t('startupPreviews')}
          </h3>
          <div className="grid gap-2">
            <button
              type="button"
              className="button-secondary w-full"
              onClick={() => setPreviewKind('startupLoading')}
            >
              {t('previewStartupLoading')}
            </button>
            <button
              type="button"
              className="button-secondary w-full"
              onClick={() => setPreviewKind('startupError')}
            >
              {t('previewStartupError')}
            </button>
          </div>
        </section>
        <section
          aria-labelledby="dev-activity-previews"
          className="mt-4 space-y-2"
        >
          <h3 id="dev-activity-previews" className="font-semibold text-muted">
            {t('activityPreviews')}
          </h3>
          <div className="grid gap-2">
            <button
              type="button"
              className="button-secondary w-full"
              onClick={() => setPreviewKind('activityLoading')}
            >
              {t('previewActivityLoading')}
            </button>
            <button
              type="button"
              className="button-secondary w-full"
              onClick={() => setPreviewKind('activityError')}
            >
              {t('previewActivityError')}
            </button>
          </div>
        </section>
        <ToastPreviewGroups openJournal={openJournal} />
      </DevPanel>
      {previewKind && (
        <ApplicationPreview
          kind={previewKind}
          onClose={() => setPreviewKind(null)}
        />
      )}
    </>
  )
}
