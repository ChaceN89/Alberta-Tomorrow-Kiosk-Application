/**
  File: AnchoredCallout.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Show a positioned validation message beside its target.

  Usage:
  - Render with a stable target element ID when validation fails.

  Notes:
  - The target receives a red highlight only while this callout is mounted.
 */

// React
import { useRef } from 'react'

// Application code
import { getVerticalPopoverPosition } from './anchorPositioning'
import { useAnchorMeasurement } from './useAnchorMeasurement'
import { useTargetHighlight } from './useTargetHighlight'

type AnchoredCalloutProps = {
  anchorId: string
  id: string
  message: string
}

export function AnchoredCallout({
  anchorId,
  id,
  message,
}: AnchoredCalloutProps) {
  const selector = `#${anchorId}`
  const popupRef = useRef<HTMLDivElement | null>(null)
  const measurement = useAnchorMeasurement({
    anchor: anchorId,
    selector,
    popupRef,
  })
  const position = measurement
    ? getVerticalPopoverPosition(
        measurement.targetRect,
        measurement.popupSize,
        'above',
      )
    : null

  useTargetHighlight({ selector, active: true, tone: 'error' })

  return (
    <div
      id={id}
      ref={popupRef}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      className="pointer-events-none fixed z-(--z-tooltip) w-max max-w-[min(20rem,calc(100vw-2rem))] rounded-lg border border-red-900 bg-red-700 px-3 py-2 text-sm font-semibold text-white shadow-lg"
      style={{
        ...(position?.style ?? {}),
        visibility: position ? 'visible' : 'hidden',
      }}
    >
      {position && (
        <span
          aria-hidden="true"
          className={`absolute size-3 rotate-45 border-red-900 bg-red-700 ${
            position.arrow.side === 'bottom'
              ? 'bottom-[-0.45rem] border-r border-b'
              : 'top-[-0.45rem] border-t border-l'
          }`}
          style={{ left: position.arrow.offset - 6 }}
        />
      )}
      <span className="relative">{message}</span>
    </div>
  )
}
