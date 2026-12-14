/**
  File: types.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define message, image, and 3D model content for the shared media viewer.

  Usage:
  - Used by MediaViewerProvider and modules that open viewer content.

  Notes:
  - Keep media-specific content separate from module checkpoint behavior.
 */
export type MessageViewerContent = {
  title: string
  subtitle?: string
  message?: string
  blocks?: readonly MessageViewerBlock[]
  hotspots?: readonly MessageViewerHotspot[]
  // Small doodles drawn side by side at the bottom of the note.
  images?: readonly {
    src: string
    alt: string
    invertInDarkMode?: boolean
  }[]
}

export type MessageViewerBlock = {
  id: string
  text: string
}

export type MediaHotspotCopy = {
  id: string
  description: string
  checkpointId?: string // Main module checkpoint completed when selected.
  journalDiscoveryId?: string // Optional saved journal detail; excluded from main progress.
}

export type ImageViewerHotspot = MediaHotspotCopy & {
  // Normalized against the source image, from 0 to 1.
  position: {
    x: number
    y: number
  }
}

export type MessageViewerHotspot = MediaHotspotCopy & {
  // Normalized against the note surface, from its top-left corner.
  position: {
    x: number
    y: number
  }
}

export type ModelViewerHotspot = MediaHotspotCopy & {
  // Coordinates use the model file's original local units before viewer scaling.
  position: {
    x: number
    y: number
    z: number
  }
}

export type ImageViewerContent = {
  title: string
  description: string
  src: string
  alt: string
  hotspots?: readonly ImageViewerHotspot[]
}

type ModelViewerContentBase = {
  title: string
  description?: string
  hotspots?: readonly ModelViewerHotspot[]
}

export type ModelViewerContent =
  | (ModelViewerContentBase & {
      format: 'fbx'
      src: string
      textureUrl?: string
    })
  | (ModelViewerContentBase & {
      format: 'obj'
      src: string
      mtlUrl?: string
      textureUrls?: Readonly<Record<string, string>>
    })

export type MediaViewerContent =
  | ({ type: 'message' } & MessageViewerContent)
  | ({ type: 'image' } & ImageViewerContent)
  | ({ type: 'model' } & ModelViewerContent)

export type MediaViewerOpenOptions = {
  // Runs when the viewer opens, e.g. to complete a checkpoint.
  onOpen?: () => void
  // Runs when a hotspot becomes active through hover or keyboard focus.
  onHotspotHover?: (hotspot: MediaHotspotCopy) => void
  onHotspotSelect?: (hotspot: MediaHotspotCopy) => void
  // The clicked element; the viewer grows out of it and falls back to the center.
  origin?: Element | null
}

// Where the viewer grows from: the center and size of the clicked element, in viewport pixels.
export type ViewerOrigin = {
  x: number
  y: number
  width: number
  height: number
  // Lets closing return to the element's position at that moment.
  element?: Element
}
