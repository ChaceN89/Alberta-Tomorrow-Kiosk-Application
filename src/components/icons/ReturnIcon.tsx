/**
  File: ReturnIcon.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Render the return arrow that means going back to the previous view.

  Usage:
  - Place inside the map's plane button while flying; the caller supplies the accessible label.

  Notes:
  - Uses the shared outlined, current-color icon style.
 */

// Application code
import { Icon } from './Icon'

export function ReturnIcon({ className = 'size-6' }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="m9 14-5-5 5-5" />
      <path d="M4 9h9.5a6.5 6.5 0 0 1 0 13H11" />
    </Icon>
  )
}
