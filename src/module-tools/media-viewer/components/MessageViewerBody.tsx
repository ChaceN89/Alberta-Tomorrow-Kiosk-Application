/**
  File: MessageViewerBody.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Show a message with an optional subtitle on a paper note that tilts in 3D when pressed.

  Usage:
  - Rendered by MediaViewerDialog for message content.

  Notes:
  - Line breaks in the message are kept, so short lists can be written as lines.
  - Optional images are drawn small and side by side at the bottom, like doodles on the note.
  - A note taller than the viewer scrolls inside; on touch screens it then pans vertically
    instead of tilting so it stays readable.
 */
import { useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import type { MediaHotspotCopy, MessageViewerContent } from '../provider/types'
import {
  MediaHotspotLayer,
  type MediaHotspotPosition,
} from './MediaHotspotLayer'
import { TiltStage } from './TiltStage'

type MessageViewerBodyProps = {
  content: MessageViewerContent
  onHotspotHover?: (hotspot: MediaHotspotCopy) => void
  onHotspotSelect?: (hotspot: MediaHotspotCopy) => void
  onMessagePointSelect?: (position: { x: number; y: number }) => void
}

export function MessageViewerBody({
  content,
  onHotspotHover,
  onHotspotSelect,
  onMessagePointSelect,
}: MessageViewerBodyProps) {
  const bodyRef = useRef<HTMLElement>(null)
  const [isScrollable, setScrollable] = useState(false)
  const blocks = content.blocks ?? [
    { id: 'message', text: content.message ?? '' },
  ]

  const hotspotPositions: Record<string, MediaHotspotPosition> =
    Object.fromEntries(
      (content.hotspots ?? []).map(({ id, position }) => [
        id,
        {
          left: `${position.x * 100}%`,
          top: `${position.y * 100}%`,
          align: position.x < 0.5 ? 'left' : 'right',
          placement: position.y < 0.5 ? 'below' : 'above',
        } satisfies MediaHotspotPosition,
      ]),
    )

  const handleSurfaceClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!onMessagePointSelect) return
    if (event.target instanceof Element) {
      if (
        event.target.closest(
          'button, [data-hotspot-marker], .media-viewer-hotspot-popover',
        )
      ) {
        return
      }
    }

    const bounds = event.currentTarget.getBoundingClientRect()
    if (bounds.width <= 0 || bounds.height <= 0) return

    onMessagePointSelect({
      x: Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width)),
      y: Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height)),
    })
  }

  useLayoutEffect(() => {
    const element = bodyRef.current

    if (!element) return

    const measure = () =>
      setScrollable(element.scrollHeight > element.clientHeight + 1)
    const observer = new ResizeObserver(measure)

    measure()
    observer.observe(element)
    return () => observer.disconnect()
  }, [content])

  return (
    <TiltStage
      surfaceClassName={`media-viewer-note ${
        isScrollable ? 'media-viewer-note--scrollable' : ''
      }`}
      onSurfaceClick={handleSurfaceClick}
    >
      <article
        ref={bodyRef}
        className="media-viewer-note__body space-y-5 px-10 pt-10 pb-16 md:px-14 md:pt-14 md:pb-24"
      >
        {content.subtitle && (
          <p className="text-lg font-semibold text-pine">{content.subtitle}</p>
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
      {content.hotspots && content.hotspots.length > 0 && (
        <MediaHotspotLayer
          hotspots={content.hotspots}
          positions={hotspotPositions}
          onHotspotHover={onHotspotHover}
          onHotspotSelect={onHotspotSelect}
        />
      )}
    </TiltStage>
  )
}
