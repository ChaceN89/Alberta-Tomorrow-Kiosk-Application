/**
  File: StepsModuleIcon.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render a rising staircase silhouette for expeditions whose parts unlock in order.

  Usage:
  - Registered in the ordered testing module settings.

  Notes:
  - Filled with the surrounding text color to match the other module icons.
 */

// Application code
import type { ModuleIconProps } from './types'

export function StepsModuleIcon({ className = '' }: ModuleIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M2 21v-4h5v-4h5V9h5V5h5v16Z" />
    </svg>
  )
}
