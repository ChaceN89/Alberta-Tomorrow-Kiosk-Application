/**
  File: MediaHotspotEditorStages.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render image, message, and 3D model hotspot placement surfaces.

  Usage:
  - Rendered by MediaHotspotEditor for the selected sample media type.

  Notes:
  - Image and model coordinates are measured from their actual media surfaces.
 */

// React
import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type {
  MessageViewerContent,
  ModelViewerContent,
} from '@/module-tools/media-viewer/provider/types'
import { getNormalizedPoint } from './hotspotEditorCoordinates'
import {
  ExistingHotspotMarkers,
  HotspotEditorMarkers,
} from './HotspotEditorMarkers'
import type {
  HotspotEditorMarkerDraft,
  HotspotEditorPoint2D,
  HotspotEditorPoint3D,
} from './types'

const ModelViewerCanvas = lazy(async () => {
  const module =
    await import('@/module-tools/media-viewer/components/ModelViewerCanvas')
  return { default: module.ModelViewerCanvas }
})

type ImageStageProps = {
  src: string
  alt: string
  existingHotspots: {
    id: string
    position: HotspotEditorPoint2D
  }[]
  hotspots: HotspotEditorMarkerDraft[]
  selectedId: string | null
  onSelect: (id: string) => void
  onAdd: (position: HotspotEditorPoint2D) => void
}

type ImageDisplaySize = {
  width: number
  height: number
}

export function ImageHotspotEditorStage({
  src,
  alt,
  existingHotspots,
  hotspots,
  selectedId,
  onSelect,
  onAdd,
}: ImageStageProps) {
  const { t } = useTranslation('development')
  const viewportRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const [displaySize, setDisplaySize] = useState<ImageDisplaySize | null>(null)
  const [pointerPosition, setPointerPosition] =
    useState<HotspotEditorPoint2D | null>(null)

  useEffect(() => {
    const viewport = viewportRef.current
    const image = imageRef.current
    if (!viewport || !image) return

    setDisplaySize(null)
    const updateDisplaySize = () => {
      const maxWidth = viewport.clientWidth
      const maxHeight = viewport.clientHeight
      if (
        maxWidth <= 0 ||
        maxHeight <= 0 ||
        image.naturalWidth <= 0 ||
        image.naturalHeight <= 0
      ) {
        return
      }

      const scale = Math.min(
        maxWidth / image.naturalWidth,
        maxHeight / image.naturalHeight,
      )
      const nextSize = {
        width: image.naturalWidth * scale,
        height: image.naturalHeight * scale,
      }
      setDisplaySize((current) =>
        current?.width === nextSize.width && current.height === nextSize.height
          ? current
          : nextSize,
      )
    }

    const resizeObserver = new ResizeObserver(updateDisplaySize)
    resizeObserver.observe(viewport)
    image.addEventListener('load', updateDisplaySize)
    if (image.complete) updateDisplaySize()

    return () => {
      resizeObserver.disconnect()
      image.removeEventListener('load', updateDisplaySize)
    }
  }, [src])

  const updatePointerPosition = (event: PointerEvent<HTMLImageElement>) => {
    const image = imageRef.current
    if (image) {
      setPointerPosition(
        getNormalizedPoint(event.clientX, event.clientY, image),
      )
    }
  }

  const addHotspot = (event: MouseEvent<HTMLImageElement>) => {
    const image = imageRef.current
    const position = image
      ? getNormalizedPoint(event.clientX, event.clientY, image)
      : null
    if (position) onAdd(position)
  }

  return (
    <div className="space-y-3">
      <div
        ref={viewportRef}
        className="flex h-[min(70vh,48rem)] min-h-112 w-full max-w-4xl items-center justify-center overflow-hidden rounded-xl border border-line bg-canvas"
      >
        <div className="relative shrink-0" style={displaySize ?? undefined}>
          <img
            ref={imageRef}
            src={src}
            alt={alt}
            draggable={false}
            className={
              displaySize
                ? 'block size-full cursor-crosshair'
                : 'block max-h-full max-w-full w-auto cursor-crosshair'
            }
            onPointerMove={updatePointerPosition}
            onPointerLeave={() => setPointerPosition(null)}
            onClick={addHotspot}
          />
          <ExistingHotspotMarkers hotspots={existingHotspots} />
          <HotspotEditorMarkers
            hotspots={hotspots}
            selectedId={selectedId}
            onSelect={onSelect}
          />
        </div>
      </div>
      <p className="text-sm text-muted" aria-live="polite">
        {pointerPosition
          ? t('hotspotEditor.pointerPosition', {
              x: pointerPosition.x.toFixed(3),
              y: pointerPosition.y.toFixed(3),
            })
          : t('hotspotEditor.movePointer')}
      </p>
    </div>
  )
}

type MessageStageProps = {
  content: MessageViewerContent
  hotspots: HotspotEditorMarkerDraft[]
  selectedId: string | null
  onSelect: (id: string) => void
  onAdd: (position: HotspotEditorPoint2D) => void
}

export function MessageHotspotEditorStage({
  content,
  hotspots,
  selectedId,
  onSelect,
  onAdd,
}: MessageStageProps) {
  const { t } = useTranslation('development')
  const surfaceRef = useRef<HTMLDivElement>(null)
  const [pointerPosition, setPointerPosition] =
    useState<HotspotEditorPoint2D | null>(null)
  const blocks = content.blocks ?? [
    { id: 'message', text: content.message ?? '' },
  ]

  const updatePointerPosition = (event: PointerEvent<HTMLElement>) => {
    const surface = surfaceRef.current
    if (surface) {
      setPointerPosition(
        getNormalizedPoint(event.clientX, event.clientY, surface),
      )
    }
  }

  const addHotspot = (event: MouseEvent<HTMLElement>) => {
    if (event.target instanceof Element && event.target.closest('button')) {
      return
    }

    const surface = surfaceRef.current
    const position = surface
      ? getNormalizedPoint(event.clientX, event.clientY, surface)
      : null
    if (position) onAdd(position)
  }

  return (
    <div className="space-y-3">
      <div className="media-viewer-stage mx-auto h-[min(70vh,48rem)] min-h-112 w-full max-w-4xl bg-canvas p-3 md:p-5">
        <div
          ref={surfaceRef}
          className="media-viewer-note media-hotspot-editor-note relative cursor-crosshair"
          onPointerMove={updatePointerPosition}
          onPointerLeave={() => setPointerPosition(null)}
          onClick={addHotspot}
        >
          <article className="media-viewer-note__body space-y-5 px-10 pt-10 pb-16 md:px-14 md:pt-14 md:pb-24">
            {content.subtitle && (
              <p className="text-lg font-semibold text-pine">
                {content.subtitle}
              </p>
            )}
            {blocks.map((block) => (
              <p
                key={block.id}
                className="whitespace-pre-line text-xl leading-relaxed md:text-2xl"
              >
                {block.text}
              </p>
            ))}
            {content.images && content.images.length > 0 && (
              <div className="media-viewer-note__doodles">
                {content.images.map((image) => (
                  <img
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    draggable={false}
                    className="media-viewer-note__doodle"
                  />
                ))}
              </div>
            )}
          </article>
          <HotspotEditorMarkers
            hotspots={hotspots}
            selectedId={selectedId}
            onSelect={onSelect}
          />
        </div>
      </div>
      <p className="text-sm text-muted" aria-live="polite">
        {pointerPosition
          ? t('hotspotEditor.pointerPosition', {
              x: pointerPosition.x.toFixed(3),
              y: pointerPosition.y.toFixed(3),
            })
          : t('hotspotEditor.movePointer')}
      </p>
    </div>
  )
}

type ModelStageProps = {
  content: ModelViewerContent
  onAdd: (position: HotspotEditorPoint3D) => void
}

export function ModelHotspotEditorStage({ content, onAdd }: ModelStageProps) {
  const { t } = useTranslation('development')

  return (
    <div className="isolate flex h-[min(70vh,48rem)] min-h-112 flex-col overflow-hidden rounded-xl border border-line">
      <Suspense
        fallback={
          <p role="status" className="p-5 text-muted">
            {t('hotspotEditor.loadingModelEditor')}
          </p>
        }
      >
        <ModelViewerCanvas content={content} onModelPointSelect={onAdd} />
      </Suspense>
    </div>
  )
}
