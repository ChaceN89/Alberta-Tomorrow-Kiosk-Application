/**
  File: ObjectiveControlAttention.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Add a compact exclamation badge to a map control needed by the current objective.

  Usage:
  - Map rail controls render this badge only when their control is relevant.

  Notes:
  - The badge is visual guidance; the player must still open and explore the control.
 */

export function ObjectiveControlAttention() {
  return (
    <span className="objective-control-attention" aria-hidden="true">
      !
    </span>
  )
}
