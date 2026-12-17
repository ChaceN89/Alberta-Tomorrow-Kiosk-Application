/**
  File: FlashlightImageFinderDialog.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Present an almost full-screen, accessible image-finding activity.

  Usage:
  - Rendered by FlashlightImageFinder while the activity is open.

  Notes:
  - The caller owns found-target state and decides whether to record progress.
 */

// React
import { useEffect, useId, useRef, useState } from 'react'
import type { AnimationEvent } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { CloseButton } from '@/components/shared/CloseButton'
import { MapResetIcon } from '@/components/icons/MapResetIcon'
import { useModalFocusTrap } from '@/components/overlays/useModalFocusTrap'
import type { FlashlightImageFinderProps } from '../types'
import { FlashlightImageStage } from './FlashlightImageStage'

// Styles
import '@/styles/module-tool-styles/FlashlightImageFinder.css'

type FlashlightImageFinderDialogProps = Omit<
  FlashlightImageFinderProps,
  | 'allowReset'
  | 'initialFoundTargetIds'
  | 'onOpen'
  | 'onTargetFound'
  | 'openLabel'
  | 'renderTrigger'
> & {
  foundTargetIds: ReadonlySet<string>
  allowReset: boolean
  onTargetFound: (targetId: string) => void
  onReset: () => void
  onClose: () => void
}

export function FlashlightImageFinderDialog({
  imageSrc,
  imageAlt,
  title,
  instructions,
  targets,
  foundTargetIds,
  allowReset,
  onTargetFound,
  onReset,
  onClose,
}: FlashlightImageFinderDialogProps) {
  const { t } = useTranslation('moduleTools')
  const dialogRef = useRef<HTMLElement>(null)
  const closeStartedRef = useRef(false)
  const [isClosing, setIsClosing] = useState(false)
  const titleId = useId()
  const instructionsId = useId()
  useModalFocusTrap(dialogRef, true)

  useEffect(() => {
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'

    return () => {
      root.style.overflow = previousOverflow
    }
  }, [])

  const hasUniqueIds =
    new Set(targets.map((target) => target.id)).size === targets.length
  const hasValidTargets = targets.every(
    ({ id, label, position, radius }) =>
      id.trim().length > 0 &&
      label.trim().length > 0 &&
      Number.isFinite(position.x) &&
      Number.isFinite(position.y) &&
      position.x >= 0 &&
      position.x <= 1 &&
      position.y >= 0 &&
      position.y <= 1 &&
      Number.isFinite(radius) &&
      radius > 0 &&
      radius <= 0.5,
  )
  const configurationError =
    targets.length === 0
      ? t('flashlightImageFinder.noTargets')
      : !hasUniqueIds
        ? t('flashlightImageFinder.duplicateTargets')
        : !hasValidTargets
          ? t('flashlightImageFinder.invalidTargets')
          : null
  const isComplete =
    !configurationError &&
    targets.every((target) => foundTargetIds.has(target.id))
  const foundTargetCount = targets.filter((target) =>
    foundTargetIds.has(target.id),
  ).length

  const requestClose = () => {
    if (closeStartedRef.current) return

    closeStartedRef.current = true
    setIsClosing(true)
  }

  const handleDialogAnimationEnd = (event: AnimationEvent<HTMLElement>) => {
    if (
      isClosing &&
      event.animationName === 'flashlight-image-finder-fall-out'
    ) {
      onClose()
    }
  }

  return (
    <div
      className="flashlight-image-finder-backdrop"
      data-closing={isClosing}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose()
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={instructionsId}
        className="flashlight-image-finder-dialog media-tool-dialog--tall"
        data-closing={isClosing}
        onAnimationEnd={handleDialogAnimationEnd}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            requestClose()
          }
        }}
      >
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-4 py-3 md:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h2 id={titleId} className="text-xl font-semibold">
                {title}
              </h2>
              {!configurationError && (
                <p
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-pine"
                >
                  <span aria-hidden="true">
                    {foundTargetCount}/{targets.length}
                  </span>
                  {isComplete && <span aria-hidden="true">✓</span>}
                  <span className="sr-only">
                    {t('flashlightImageFinder.progress', {
                      found: foundTargetCount,
                      total: targets.length,
                    })}
                    {isComplete && ` ${t('flashlightImageFinder.complete')}`}
                  </span>
                </p>
              )}
            </div>
            <p id={instructionsId} className="mt-1 text-sm text-muted">
              {instructions}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {allowReset && (
              <button
                type="button"
                className="flex size-11 items-center justify-center rounded-lg text-muted hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-40"
                aria-label={t('flashlightImageFinder.reset')}
                title={t('flashlightImageFinder.reset')}
                disabled={foundTargetIds.size === 0}
                onClick={onReset}
              >
                <MapResetIcon className="size-5" />
              </button>
            )}
            <CloseButton
              label={t('flashlightImageFinder.close')}
              onClick={requestClose}
            />
          </div>
        </header>
        {configurationError ? (
          <p role="alert" className="m-4 rounded-lg border border-line p-4">
            {configurationError}
          </p>
        ) : (
          <FlashlightImageStage
            key={imageSrc}
            imageSrc={imageSrc}
            imageAlt={imageAlt}
            instructionsId={instructionsId}
            targets={targets}
            foundTargetIds={foundTargetIds}
            onTargetFound={onTargetFound}
          />
        )}
      </section>
    </div>
  )
}
