/**
  File: TutorialDialog.tsx | Author: Chace Nielson
  Date Created: Nov 5, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Present an accessible app-managed modal step for first-use tutorials.

  Usage:
  - Render while a tutorial step is active and provide its localized copy.

  Notes:
  - Escape skips the current tutorial step flow without entering the browser top layer.
 */

// React
import {
  useRef,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react'

// Application code
import { useModalFocusTrap } from '@/components/overlays/useModalFocusTrap'
import type { TutorialTransitionType } from '../types'

type TutorialDialogProps = {
  children: ReactNode
  ariaLabelledBy: string
  ariaDescribedBy: string
  className: string
  transitionType: TutorialTransitionType
  style?: CSSProperties
  dialogRef?: RefObject<HTMLDialogElement | null>
  onEscape?: () => void
}

export function TutorialDialog({
  children,
  ariaLabelledBy,
  ariaDescribedBy,
  className,
  transitionType,
  style,
  dialogRef,
  onEscape,
}: TutorialDialogProps) {
  const internalDialogRef = useRef<HTMLDialogElement>(null)
  const activeDialogRef = dialogRef ?? internalDialogRef
  const isVisible = style?.visibility !== 'hidden'
  const isBaseCampDialog = className
    .split(/\s+/)
    .includes('tutorial-dialog--base-camp')

  useModalFocusTrap(activeDialogRef, isVisible)

  return (
    <>
      <div
        className={`tutorial-dialog-backdrop ${
          isBaseCampDialog ? 'tutorial-dialog-backdrop--base-camp' : ''
        } tutorial-dialog-backdrop--${transitionType}`}
        hidden={!isVisible}
        aria-hidden="true"
      />
      <dialog
        ref={activeDialogRef}
        open
        tabIndex={-1}
        aria-modal="true"
        className={className}
        style={style}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            onEscape?.()
          }
        }}
      >
        {children}
      </dialog>
    </>
  )
}
