/**
  File: TiltablePhoto.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Show an image as large as its area allows, as a photo that tilts in 3D when pressed.

  Usage:
  - Rendered by ImageViewerBody.

  Notes:
  - The frame is sized to the image's own proportions so the tilt hugs the picture, not
    the letterboxed area around it. Styles are in MediaViewer.css.
 */

// React
import { useState, type CSSProperties } from 'react'

// Application code
import type { ImageViewerHotspot, MediaHotspotCopy } from '../provider/types'
import { MediaHotspotLayer } from './MediaHotspotLayer'
import { TiltStage } from './TiltStage'

type TiltablePhotoProps = {
  src: string
  alt: string
  hotspots?: readonly ImageViewerHotspot[]
  onHotspotHover?: (hotspot: MediaHotspotCopy) => void
  onHotspotSelect?: (hotspot: MediaHotspotCopy) => void
}

const DEFAULT_RATIO = 3 / 2

export function TiltablePhoto({
  src,
  alt,
  hotspots = [],
  onHotspotHover,
  onHotspotSelect,
}: TiltablePhotoProps) {
  const [ratio, setRatio] = useState(DEFAULT_RATIO)

  return (
    <TiltStage
      surfaceClassName="media-viewer-photo"
      surfaceStyle={{ '--photo-ratio': ratio } as CSSProperties}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="block size-full"
        onLoad={(event) =>
          setRatio(
            event.currentTarget.naturalWidth /
              event.currentTarget.naturalHeight,
          )
        }
      />
      {hotspots.length > 0 && (
        <MediaHotspotLayer
          hotspots={hotspots}
          positions={Object.fromEntries(
            hotspots.map(({ id, position }) => [
              id,
              {
                left: `${position.x * 100}%`,
                top: `${position.y * 100}%`,
                align: position.x < 0.5 ? 'left' : 'right',
                placement: position.y < 0.5 ? 'below' : 'above',
              },
            ]),
          )}
          onHotspotHover={onHotspotHover}
          onHotspotSelect={onHotspotSelect}
        />
      )}
    </TiltStage>
  )
}
