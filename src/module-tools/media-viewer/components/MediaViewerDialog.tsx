/**
  File: MediaViewerDialog.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render the viewer overlay with a shared header and the selected media body.

  Usage:
  - Rendered once by MediaViewerProvider.

  Notes:
  - Escape and backdrop clicks ask the provider to close so the closing animation plays.
 */

// React
import { lazy, Suspense, useId, useLayoutEffect } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useAudioPlayer } from '@/module-tools/media-player/hooks/useAudioPlayer'
import { useModalFocusTrap } from '@/components/overlays/useModalFocusTrap'
import { useViewerDialog } from '../hooks/useViewerDialog'
import type {
  MediaHotspotCopy,
  MediaViewerContent,
  ViewerOrigin,
} from '../provider/types'
import { ImageViewerBody } from './ImageViewerBody'
import { MessageViewerBody } from './MessageViewerBody'
import { ViewerHeader } from './ViewerHeader'

const ModelViewerBody = lazy(() =>
  import('./ModelViewerBody').then((module) => ({
    default: module.ModelViewerBody,
  })),
)

type MediaViewerDialogProps = {
  content: MediaViewerContent | null
  origin: ViewerOrigin | null
  isClosing: boolean
  onRequestClose: () => void
  onHotspotHover: (hotspot: MediaHotspotCopy) => void
  onHotspotSelect: (hotspot: MediaHotspotCopy) => void
}

export function MediaViewerDialog({
  content,
  origin,
  isClosing,
  onRequestClose,
  onHotspotHover,
  onHotspotSelect,
}: MediaViewerDialogProps) {
  const { t } = useTranslation('moduleTools')
  const { isFullscreen: isPlayerFullscreen } = useAudioPlayer()
  const titleId = useId()
  const dialogRef = useViewerDialog(content, origin, isClosing)
  const imageSrc = content?.type === 'image' ? content.src : null
  useModalFocusTrap(dialogRef, content !== null && !isPlayerFullscreen)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    dialog.style.removeProperty('width')
    if (!imageSrc) return

    const stage = dialog.querySelector<HTMLElement>('.media-viewer-stage')
    const photo = dialog.querySelector<HTMLElement>('.media-viewer-photo')
    if (!stage || !photo) return

    const fitDialogToPhoto = () => {
      if (photo.offsetWidth === 0) return

      const stageStyle = getComputedStyle(stage)
      const dialogStyle = getComputedStyle(dialog)
      const surroundingWidth =
        Number.parseFloat(stageStyle.paddingLeft) +
        Number.parseFloat(stageStyle.paddingRight) +
        Number.parseFloat(dialogStyle.borderLeftWidth) +
        Number.parseFloat(dialogStyle.borderRightWidth)

      dialog.style.width = `${Math.ceil(photo.offsetWidth + surroundingWidth)}px`
    }

    const resizeObserver = new ResizeObserver(fitDialogToPhoto)
    resizeObserver.observe(photo)
    const image = photo.querySelector('img')
    image?.addEventListener('load', fitDialogToPhoto)
    fitDialogToPhoto()

    let resizeFrame: number | undefined
    const handleResize = () => {
      dialog.style.removeProperty('width')
      if (resizeFrame !== undefined) cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(fitDialogToPhoto)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      resizeObserver.disconnect()
      image?.removeEventListener('load', fitDialogToPhoto)
      window.removeEventListener('resize', handleResize)
      if (resizeFrame !== undefined) cancelAnimationFrame(resizeFrame)
      dialog.style.removeProperty('width')
    }
  }, [dialogRef, imageSrc])

  return (
    <div
      className="media-viewer-backdrop"
      data-motion={content ? (isClosing ? 'closing' : 'opening') : undefined}
      hidden={!content}
      inert={!content || isPlayerFullscreen}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onRequestClose()
        }
      }}
    >
      <dialog
        ref={dialogRef}
        open={content !== null}
        tabIndex={-1}
        aria-modal={content !== null && !isPlayerFullscreen ? true : undefined}
        aria-labelledby={titleId}
        className={`media-viewer w-[min(80rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-ink shadow-2xl ${
          content?.type === 'image'
            ? 'media-tool-dialog--tall media-viewer--image'
            : 'h-[min(92dvh,56rem)]'
        }`}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            onRequestClose()
          }
        }}
      >
        {content && (
          <div className="flex h-full flex-col">
            <ViewerHeader
              title={content.title}
              description={
                content.type === 'message'
                  ? content.subtitle
                  : content.description
              }
              titleId={titleId}
              onClose={onRequestClose}
            />
            {content.type === 'message' ? (
              <MessageViewerBody
                content={content}
                onHotspotHover={onHotspotHover}
                onHotspotSelect={onHotspotSelect}
              />
            ) : content.type === 'image' ? (
              <ImageViewerBody
                content={content}
                onHotspotHover={onHotspotHover}
                onHotspotSelect={onHotspotSelect}
              />
            ) : (
              <Suspense
                fallback={
                  <p role="status" className="p-6 text-center text-muted">
                    {t('mediaViewer.modelLoading')}
                  </p>
                }
              >
                <ModelViewerBody
                  content={content}
                  onHotspotHover={onHotspotHover}
                  onHotspotSelect={onHotspotSelect}
                />
              </Suspense>
            )}
          </div>
        )}
      </dialog>
    </div>
  )
}
