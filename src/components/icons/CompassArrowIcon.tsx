/**
  File: CompassArrowIcon.tsx | Author: Chace Nielson
  Date Created: Nov 9, 2026
  Date Updated: Nov 9, 2026

  Description:
  - Draw a faceted, forward-pointing destination compass arrow.

  Usage:
  - Rotated by the flight destination compass.

  Notes:
  - Decorative; the compass supplies localized direction text.
 */
export function CompassArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" fill="none">
      <path d="M32 4 53 53 32 43 11 53Z" fill="currentColor" />
      <path d="M32 4 53 53 32 43Z" fill="#fff" fillOpacity=".16" />
      <path
        d="M32 4 53 53 32 43 11 53Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}
