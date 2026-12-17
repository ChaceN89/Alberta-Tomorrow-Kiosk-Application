/**
  File: LockIcon.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render the padlock icon that marks a locked part of an expedition.

  Usage:
  - Place beside a disabled control; the caller supplies the accessible label.

  Notes:
  - Uses the shared outlined, current-color icon style.
 */

// Application code
import { Icon } from './Icon'

type LockIconProps = {
  className?: string
}

export function LockIcon({ className = 'size-5' }: LockIconProps) {
  return (
    <Icon className={className}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2" />
    </Icon>
  )
}
