/**
  File: ObjectiveMarker.tsx | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Render the shared objective exclamation marker as a decorative icon or button.

  Usage:
  - Objective summaries use the span form; collapsed guides use the button form.

  Notes:
  - The caller owns drag, position, accessibility text, and activation behavior.
 */

// React
import type { ButtonHTMLAttributes } from 'react'

type ObjectiveMarkerProps =
  | {
      as: 'span'
      className?: string
    }
  | ({
      as: 'button'
    } & ButtonHTMLAttributes<HTMLButtonElement>)

export function ObjectiveMarker(props: ObjectiveMarkerProps) {
  if (props.as === 'span') {
    return (
      <span
        className={`objective-marker ${props.className ?? ''}`}
        aria-hidden="true"
      >
        !
      </span>
    )
  }

  const { as, className = '', children, ...buttonProps } = props
  void as
  return (
    <button
      {...buttonProps}
      className={`objective-marker objective-marker--button ${className}`}
    >
      {children ?? <span aria-hidden="true">!</span>}
    </button>
  )
}
