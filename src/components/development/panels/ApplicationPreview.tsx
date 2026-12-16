/**
  File: ApplicationPreview.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Show a contained, dismissible preview of a startup or activity screen.

  Usage:
  - Rendered by ApplicationPreviewsPanel when a preview is selected.

  Notes:
  - The preview stays in the global developer-tools host and below global toasts.
 */

// React
import { useId, useRef } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Assets
import logo from '@/assets/expedition.svg'

// Application code
import { Loading } from '@/components/app-states/Loading'
import { useModalFocusTrap } from '@/components/overlays/useModalFocusTrap'

export type ApplicationPreviewKind =
  'startupLoading' | 'startupError' | 'activityLoading' | 'activityError'

type ApplicationPreviewProps = {
  kind: ApplicationPreviewKind
  onClose: () => void
}

const previewTitleKeys = {
  startupLoading: 'previewStartupLoading',
  startupError: 'previewStartupError',
  activityLoading: 'previewActivityLoading',
  activityError: 'previewActivityError',
} as const satisfies Record<ApplicationPreviewKind, string>

export function ApplicationPreview({ kind, onClose }: ApplicationPreviewProps) {
  const { t: tGlobal } = useTranslation('global')
  const { t } = useTranslation('development')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const isLoading = kind === 'startupLoading' || kind === 'activityLoading'

  useModalFocusTrap(dialogRef, true)

  const closePreview = () => {
    onClose()
  }

  return (
    <div
      className="pointer-events-auto fixed inset-0 z-(--z-application-preview) grid place-items-center bg-ink/60 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) closePreview()
      }}
    >
      <dialog
        ref={dialogRef}
        open
        tabIndex={-1}
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative m-0 h-[min(36rem,calc(100dvh-2rem))] max-h-[calc(100dvh-2rem)] w-[min(42rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-2xl border border-line bg-surface p-0 text-ink shadow-2xl"
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            closePreview()
          }
        }}
      >
        <div className="flex h-full flex-col">
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
            <h2 id={titleId} className="text-lg">
              {t(previewTitleKeys[kind])}
            </h2>
            <button
              type="button"
              className="flex size-10 shrink-0 items-center justify-center rounded-full text-xl text-muted hover:bg-canvas"
              aria-label={t('closePreview')}
              onClick={closePreview}
            >
              <span aria-hidden="true">×</span>
            </button>
          </header>
          <div className="grid min-h-0 flex-1 place-items-center overflow-y-auto bg-canvas p-4 sm:p-6">
            {kind === 'startupLoading' ? (
              <div className="flex flex-col items-center px-4 text-center">
                <img src={logo} alt="" className="mb-4 size-14" />
                <h1 className="text-2xl font-bold text-pine">
                  {tGlobal('app.name')}
                </h1>
                <Loading label={tGlobal('app.startupLoading')} />
              </div>
            ) : isLoading ? (
              <Loading label={tGlobal('preload.preparing')} />
            ) : (
              <section
                role="alert"
                className="w-full max-w-lg rounded-2xl border border-line bg-surface p-5 text-center sm:p-8"
              >
                <h1 className="text-2xl">
                  {kind === 'startupError'
                    ? tGlobal('app.startupErrorTitle')
                    : tGlobal('preload.errorTitle')}
                </h1>
                <p className="my-4 text-muted">
                  {kind === 'startupError'
                    ? tGlobal('app.startupErrorDescription')
                    : tGlobal('preload.errorDescription')}
                </p>
                <button type="button" className="button" onClick={closePreview}>
                  {tGlobal('app.retry')}
                </button>
              </section>
            )}
          </div>
        </div>
      </dialog>
    </div>
  )
}
