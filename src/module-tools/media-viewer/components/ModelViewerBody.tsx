/**
  File: ModelViewerBody.tsx | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Present 3D models inside the shared media viewer.

  Usage:
  - Lazy-loaded by MediaViewerDialog for model content.

  Notes:
  - The journal uses a static preview and only loads the model after it is opened.
 */

// Application code
import type { MediaHotspotCopy, ModelViewerContent } from '../provider/types'
import { ModelViewerCanvas } from './ModelViewerCanvas'

type ModelViewerBodyProps = {
  content: ModelViewerContent
  onHotspotHover?: (hotspot: MediaHotspotCopy) => void
  onHotspotSelect?: (hotspot: MediaHotspotCopy) => void
}

export function ModelViewerBody({
  content,
  onHotspotHover,
  onHotspotSelect,
}: ModelViewerBodyProps) {
  return (
    <ModelViewerCanvas
      content={content}
      onHotspotHover={onHotspotHover}
      onHotspotSelect={onHotspotSelect}
    />
  )
}
