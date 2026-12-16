/**
  File: GeneralPublicAccountIcon.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Represent the general public with a globe and latitude lines.

  Usage:
  - Displayed beside the general public account option during registration.

  Notes:
  - Decorative; the account option provides the accessible name.
 */

// Application code
import { Icon } from '../Icon'

type GeneralPublicAccountIconProps = {
  className: string
}

export function GeneralPublicAccountIcon({
  className,
}: GeneralPublicAccountIconProps) {
  return (
    <Icon className={className} strokeWidth={1.8}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.3 9h17.4M3.3 15h17.4" />
      <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </Icon>
  )
}
