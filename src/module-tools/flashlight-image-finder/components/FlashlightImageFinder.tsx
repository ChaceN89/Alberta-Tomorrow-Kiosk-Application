/**
  File: FlashlightImageFinder.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Open the image finder and retain found targets until the player resets it.

  Usage:
  - Render with image content, target areas, and an optional progress callback.

  Notes:
  - The tool does not write journal or expedition progress itself.
 */

// React
import { useEffect, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// React
import { createPortal } from 'react-dom'

// Application code
import { subscribeToCloseTransientOverlays } from '@/components/overlays/closeTransientOverlays'
import type { FlashlightImageFinderProps } from '../types'
import { FlashlightImageFinderDialog } from './FlashlightImageFinderDialog'

export function FlashlightImageFinder({
  imageSrc,
  imageAlt,
  title,
  instructions,
  openLabel,
  targets,
  initialFoundTargetIds = [],
  allowReset = true,
  renderTrigger,
  defaultOpen = false,
  onOpen,
  onClose,
  onTargetFound,
}: FlashlightImageFinderProps) {
  const { t } = useTranslation('moduleTools')
  const [isOpen, setOpen] = useState(defaultOpen)
  const [foundTargetIds, setFoundTargetIds] = useState<ReadonlySet<string>>(
    () => new Set(initialFoundTargetIds),
  )
  const foundTargetIdsRef = useRef<ReadonlySet<string>>(
    new Set(initialFoundTargetIds),
  )

  // Close when something that must appear on top, such as the journal, asks for room.
  useEffect(
    () =>
      isOpen
        ? subscribeToCloseTransientOverlays(() => {
            setOpen(false)
            onClose?.()
          })
        : undefined,
    [isOpen, onClose],
  )

  const openFinder = () => {
    onOpen?.()
    setOpen(true)
  }

  const handleTargetFound = (targetId: string) => {
    if (foundTargetIdsRef.current.has(targetId)) return

    const nextFoundIds = new Set(foundTargetIdsRef.current)
    nextFoundIds.add(targetId)
    foundTargetIdsRef.current = nextFoundIds
    setFoundTargetIds(nextFoundIds)
    onTargetFound?.(targetId)
  }

  const resetFinder = () => {
    const empty = new Set<string>()
    foundTargetIdsRef.current = empty
    setFoundTargetIds(empty)
  }

  return (
    <>
      {renderTrigger ? (
        renderTrigger(openFinder)
      ) : (
        <button type="button" className="button" onClick={openFinder}>
          {openLabel ?? t('flashlightImageFinder.open')}
        </button>
      )}
      {isOpen &&
        createPortal(
          <FlashlightImageFinderDialog
            imageSrc={imageSrc}
            imageAlt={imageAlt}
            title={title}
            instructions={instructions}
            targets={targets}
            foundTargetIds={foundTargetIds}
            allowReset={allowReset}
            onTargetFound={handleTargetFound}
            onReset={resetFinder}
            onClose={() => {
              setOpen(false)
              onClose?.()
            }}
          />,
          document.body,
        )}
    </>
  )
}
