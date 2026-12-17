/**
  File: closeTransientOverlays.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Let something that must appear on top, like the journal opened from a toast, clear overlays in its way.

  Usage:
  - Call closeTransientOverlays before opening the journal from a toast.
  - Overlays call subscribeToCloseTransientOverlays while open and close themselves when told.

  Notes:
  - The media viewer and flashlight finder close; the media player only leaves fullscreen and keeps playing.
  - A window event keeps the overlay providers independent of each other and of the journal.
 */
const CLOSE_EVENT = 'alberta:close-transient-overlays'

export function closeTransientOverlays() {
  window.dispatchEvent(new Event(CLOSE_EVENT))
}

// Returns the cleanup function that removes the listener.
export function subscribeToCloseTransientOverlays(onClose: () => void) {
  window.addEventListener(CLOSE_EVENT, onClose)

  return () => window.removeEventListener(CLOSE_EVENT, onClose)
}
