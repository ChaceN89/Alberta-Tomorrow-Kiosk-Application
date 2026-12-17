/**
  File: mapErrorPreview.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Publish development-only requests to preview the map warning rail.

  Usage:
  - Developer preview tools request a preview; AlbertaMapController consumes it.

  Notes:
  - The event is inert in production because no production UI publishes it.
 */

export const MAP_ERROR_PREVIEW_EVENT = 'alberta:preview-map-error'

export function previewMapError() {
  window.dispatchEvent(new CustomEvent(MAP_ERROR_PREVIEW_EVENT))
}

export function closeMapErrorPreview() {
  window.dispatchEvent(
    new CustomEvent(MAP_ERROR_PREVIEW_EVENT, { detail: 'close' }),
  )
}
