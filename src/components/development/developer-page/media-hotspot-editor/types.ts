/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define temporary hotspot editor media and draft types.

  Usage:
  - Shared by the developer hotspot editor, its preview stages, and formatter.

  Notes:
  - Drafts remain local to the developer page until copied into an asset.
 */

// Application code
import type {
  ImageViewerHotspot,
  MessageViewerHotspot,
  ModelViewerHotspot,
} from '@/module-tools/media-viewer/provider/types'

export type HotspotEditorMediaType = 'image' | 'message' | 'model'

export type HotspotEditorDraft =
  | {
      draftId: string
      mediaType: 'image'
      hotspot: ImageViewerHotspot
    }
  | {
      draftId: string
      mediaType: 'message'
      hotspot: MessageViewerHotspot
    }
  | {
      draftId: string
      mediaType: 'model'
      hotspot: ModelViewerHotspot
    }

export type HotspotEditorPoint2D = ImageViewerHotspot['position']
export type HotspotEditorPoint3D = ModelViewerHotspot['position']

export type HotspotEditorMarkerDraft = {
  draftId: string
  position: HotspotEditorPoint2D
}
