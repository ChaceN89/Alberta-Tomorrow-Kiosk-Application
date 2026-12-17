/**
  File: StudyAreaIcon.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Render the study area icon: a map frame with a location pin.

  Usage:
  - Place inside a button; the caller supplies the accessible label.

  Notes:
  - Uses the shared outlined, current-color icon style.
 */

// Application code
import { Icon } from './Icon'

type StudyAreaIconProps = {
  className?: string
}

export function StudyAreaIcon({ className = 'size-6' }: StudyAreaIconProps) {
  return (
    <Icon className={className}>
      <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
      <path d="M12 16.5s-3-2.6-3-5.2a3 3 0 0 1 6 0c0 2.6-3 5.2-3 5.2Z" />
      <circle cx="12" cy="11.3" r="1" />
    </Icon>
  )
}
