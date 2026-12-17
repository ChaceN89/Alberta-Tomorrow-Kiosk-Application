/**
  File: LayersIcon.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Render the stacked-layers icon for the map layers and legend button.

  Usage:
  - Place inside a map control button; the caller supplies the accessible label.

  Notes:
  - Uses the shared outlined, current-color icon style.
 */

// Application code
import { Icon } from './Icon'

type LayersIconProps = {
  className?: string
}

export function LayersIcon({ className = 'size-6' }: LayersIconProps) {
  return (
    <Icon className={className}>
      <path d="m12 4 8.5 4.5L12 13 3.5 8.5 12 4Z" />
      <path d="m3.5 12.5 8.5 4.5 8.5-4.5" />
      <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
    </Icon>
  )
}
