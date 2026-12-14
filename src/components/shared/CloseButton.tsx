/**
  File: CloseButton.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render a consistent, accessible close control for shared overlays.

  Usage:
  - Pass the translated accessible label and close handler.

  Notes:
  - Keep the touch target and focus treatment consistent across overlays.
 */
type CloseButtonProps = {
  label: string
  onClick: () => void
}

export function CloseButton({ label, onClick }: CloseButtonProps) {
  return (
    <button
      type="button"
      className="flex size-12 shrink-0 items-center justify-center rounded-xl text-2xl text-muted hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      aria-label={label}
      onClick={onClick}
    >
      <span aria-hidden="true">×</span>
    </button>
  )
}
