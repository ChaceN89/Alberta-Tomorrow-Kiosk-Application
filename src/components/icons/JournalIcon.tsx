/**
  File: JournalIcon.tsx | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Render the shared journal icon: a book with a title label, text lines, and a pencil.

  Usage:
  - Place inside a button with an accessible label supplied by the caller.

  Notes:
  - Uses the shared outlined, current-color icon style.
 */

// Application code
import { Icon } from './Icon'

type JournalIconProps = {
  className?: string
}

export function JournalIcon({ className = 'size-5' }: JournalIconProps) {
  return (
    <Icon className={className}>
      <path d="M15 3H6.5A2.5 2.5 0 0 0 4 5.5v14A1.5 1.5 0 0 0 5.5 21H11M15 3v5" />
      <rect x="7" y="6" width="5.5" height="3" rx=".5" />
      <path d="M7 13h5M7 16.5h3.5" />
      <path d="m19 10 1.6 1.6L14.5 17.7 12.4 18l.3-2.1Z" />
    </Icon>
  )
}
