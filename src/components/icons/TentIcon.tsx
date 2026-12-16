/**
  File: TentIcon.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render the tent icon that stands for Base Camp.

  Usage:
  - Place inside a link or button with an accessible label supplied by the caller.

  Notes:
  - Uses the shared outlined, current-color icon style.
 */

// Application code
import { Icon } from './Icon'

type TentIconProps = {
  className?: string
}

export function TentIcon({ className = 'size-5' }: TentIconProps) {
  return (
    <Icon className={className}>
      <path d="m3 20 9-16 9 16Z" />
      <path d="m9.5 20 2.5-5 2.5 5M12 4v11" />
    </Icon>
  )
}
