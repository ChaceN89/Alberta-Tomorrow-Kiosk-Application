/**
  File: CheckIcon.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render the checkmark icon that marks a finished part of an expedition.

  Usage:
  - Place beside a finished item; the caller supplies the accessible label.

  Notes:
  - Uses the shared outlined, current-color icon style.
 */

// Application code
import { Icon } from './Icon'

type CheckIconProps = {
  className?: string
}

export function CheckIcon({ className = 'size-5' }: CheckIconProps) {
  return (
    <Icon className={className}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Icon>
  )
}
