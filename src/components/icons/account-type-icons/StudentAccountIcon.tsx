/**
  File: StudentAccountIcon.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Represent a student with a graduation cap and open book.

  Usage:
  - Displayed beside the student account option during registration.

  Notes:
  - Decorative; the account option provides the accessible name.
 */

// Application code
import { Icon } from '../Icon'

type StudentAccountIconProps = {
  className: string
}

export function StudentAccountIcon({ className }: StudentAccountIconProps) {
  return (
    <Icon className={className} strokeWidth={1.8}>
      <path d="m3 7.5 9-4.5 9 4.5-9 4.5-9-4.5Z" />
      <path d="M7 9.5v3.7c0 1.8 2.2 3.1 5 3.1s5-1.3 5-3.1V9.5" />
      <path d="M21 8v5" />
      <path d="M4.5 16.1c2-.8 4.7-.5 7.5 1.1 2.8-1.6 5.5-1.9 7.5-1.1v4.4c-2-.8-4.7-.5-7.5 1.1-2.8-1.6-5.5-1.9-7.5-1.1v-4.4Z" />
      <path d="M12 17.2v4.4" />
    </Icon>
  )
}
