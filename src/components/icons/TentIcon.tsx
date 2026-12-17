/**
  File: TentIcon.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render the tent icon that stands for Base Camp: a tepee-style tent with crossed poles and a door.

  Usage:
  - Place inside a link or button with an accessible label supplied by the caller.

  Notes:
  - The tent body is solid with the door cut out; the poles and ground line use the shared stroke style.
 */

// Application code
import { Icon } from './Icon'

type TentIconProps = {
  className?: string
}

export function TentIcon({ className = 'size-5' }: TentIconProps) {
  return (
    <Icon className={className}>
      <path d="M9.5 3.5 13.5 8M14.5 3.5l-4 4.5" />
      <path
        fillRule="evenodd"
        fill="currentColor"
        d="M12 7 4.2 20.5h15.6Zm0 5.8c-1.7 2.1-2.5 4.8-2.7 7.7h5.4c-.2-2.9-1-5.6-2.7-7.7Z"
      />
      <path d="M2.5 20.5h19" />
    </Icon>
  )
}
