/**
  File: CompassModuleIcon.tsx | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Render a route compass icon for the open-flow testing expedition.

  Usage:
  - Registered in Testing Module 3 settings.

  Notes:
  - Decorative; the module card supplies the visible title.
 */

import type { ModuleIconProps } from './types'

export function CompassModuleIcon({ className = '' }: ModuleIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9Z" />
      <path d="M12 3v2M21 12h-2M12 21v-2M3 12h2" />
    </svg>
  )
}
