/**
  File: Map3dIcon.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Render the cube icon that stands for the 3D map.

  Usage:
  - Place inside the map's 2D/3D button; the caller supplies the accessible label.

  Notes:
  - Uses the shared outlined, current-color icon style.
 */

// Application code
import { Icon } from './Icon'

export function Map3dIcon({ className = 'size-6' }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="M3 8v8l9 5 9-5V8m-9 5v8" />
    </Icon>
  )
}
