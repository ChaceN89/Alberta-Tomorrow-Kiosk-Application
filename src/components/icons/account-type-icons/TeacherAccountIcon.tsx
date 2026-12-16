/**
  File: TeacherAccountIcon.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Represent a teacher presenting beside a classroom board.

  Usage:
  - Displayed beside the teacher account option during registration.

  Notes:
  - Decorative; the account option provides the accessible name.
 */

// Application code
import { Icon } from '../Icon'

type TeacherAccountIconProps = {
  className: string
}

export function TeacherAccountIcon({ className }: TeacherAccountIconProps) {
  return (
    <Icon className={className} strokeWidth={1.8}>
      <rect x="2.5" y="3.5" width="13.5" height="12" rx="1.5" />
      <path d="M5.5 7h7M5.5 10h4" />
      <path d="M9 15.5v4M6.5 20.5h5" />
      <circle cx="18" cy="7.5" r="2" />
      <path d="M15.5 20v-1.5a2.5 2.5 0 0 1 5 0V20M16 12l-3.5 3" />
    </Icon>
  )
}
