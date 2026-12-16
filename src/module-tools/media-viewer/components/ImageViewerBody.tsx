/**
  File: ImageViewerBody.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Show an image as large as the dialog allows, with its description above it.

  Usage:
  - Rendered by MediaViewerDialog for image content.

  Notes:
  - A long description is clamped; expanding it gives the image less room.
  - The image is a TiltablePhoto: pressing and dragging tilts it in 3D.
 */

// Application code
import type { ImageViewerContent, MediaHotspotCopy } from '../provider/types'
import { TiltablePhoto } from './TiltablePhoto'

type ImageViewerBodyProps = {
  content: ImageViewerContent
  onHotspotHover?: (hotspot: MediaHotspotCopy) => void
  onHotspotSelect?: (hotspot: MediaHotspotCopy) => void
}

export function ImageViewerBody({
  content,
  onHotspotHover,
  onHotspotSelect,
}: ImageViewerBodyProps) {
  return (
    <TiltablePhoto
      src={content.src}
      alt={content.alt}
      hotspots={content.hotspots}
      onHotspotHover={onHotspotHover}
      onHotspotSelect={onHotspotSelect}
    />
  )
}
