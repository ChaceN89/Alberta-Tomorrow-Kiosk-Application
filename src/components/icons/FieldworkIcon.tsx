/**
  File: FieldworkIcon.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render the binoculars icon that stands for hands-on fieldwork sessions.

  Usage:
  - Place inside a link, button, or heading; the caller supplies any accessible label.

  Notes:
  - Uses the shared outlined, current-color icon style.
 */

// Application code
import { Icon } from './Icon'

type FieldworkIconProps = {
  className?: string
}

export function FieldworkIcon({ className = 'size-5' }: FieldworkIconProps) {
  return (
    <Icon className={className}>
      <path d="M5.5 9V5h3v4M15.5 9V5h3v4" />
      <path d="M5 9h4a1 1 0 0 1 1 1v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a1 1 0 0 1 1-1ZM15 9h4a1 1 0 0 1 1 1v8a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-8a1 1 0 0 1 1-1Z" />
      <path d="M10 13h4" />
    </Icon>
  )
}
