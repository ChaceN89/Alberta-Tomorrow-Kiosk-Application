/**
  File: MediaViewerProvider.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Provide a shared popup for reading messages, viewing images, and exploring models.
  - Allow callers to grant progress when a viewer is opened.
  - Grow the viewer out of the clicked element and shrink it away when closed.

  Usage:
  - Wrap application routes in MediaViewerProvider and call useMediaViewer in a module.

  Notes:
  - The journal stays behind the viewer when both are requested, unless a toast asks the viewer to close.
  - Motion lives in MediaViewer.css; CLOSE_DURATION_MS must match its closing animation.
  - The dialog, its bodies, and the dialog behavior are in components/ and hooks/.
 */

// React
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

// Application code
import { subscribeToCloseTransientOverlays } from '@/components/overlays/closeTransientOverlays'
import { MediaViewerDialog } from '../components/MediaViewerDialog'
import { MediaViewerContext } from './MediaViewerContext'
import type {
  ImageViewerContent,
  MediaHotspotCopy,
  MediaViewerContent,
  MediaViewerOpenOptions,
  MessageViewerContent,
  ModelViewerContent,
  ViewerOrigin,
} from './types'
import { measureOrigin } from '../utils/viewerOrigin'

// Styles
import '@/styles/module-tool-styles/MediaViewer.css'

const CLOSE_DURATION_MS = 320

type MediaViewerProviderProps = {
  children: ReactNode
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function MediaViewerProvider({ children }: MediaViewerProviderProps) {
  const [content, setContent] = useState<MediaViewerContent | null>(null)
  const [origin, setOrigin] = useState<ViewerOrigin | null>(null)
  const [isClosing, setClosing] = useState(false)
  const closeTimerRef = useRef<number | null>(null)
  const hotspotSelectRef = useRef<
    ((hotspot: MediaHotspotCopy) => void) | undefined
  >(undefined)
  const hotspotHoverRef = useRef<
    ((hotspot: MediaHotspotCopy) => void) | undefined
  >(undefined)

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current === null) return

    window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = null
  }, [])

  const open = useCallback(
    (next: MediaViewerContent, options?: MediaViewerOpenOptions) => {
      clearCloseTimer()
      setClosing(false)
      options?.onOpen?.()
      hotspotHoverRef.current = options?.onHotspotHover
      hotspotSelectRef.current = options?.onHotspotSelect
      setOrigin(options?.origin ? measureOrigin(options.origin) : null)
      setContent(next)
    },
    [clearCloseTimer],
  )

  const openMessage = useCallback(
    (message: MessageViewerContent, options?: MediaViewerOpenOptions) =>
      open({ type: 'message', ...message }, options),
    [open],
  )

  const openImage = useCallback(
    (image: ImageViewerContent, options?: MediaViewerOpenOptions) =>
      open({ type: 'image', ...image }, options),
    [open],
  )

  const openModel = useCallback(
    (model: ModelViewerContent, options?: MediaViewerOpenOptions) =>
      open({ type: 'model', ...model }, options),
    [open],
  )

  const finishClose = useCallback(() => {
    clearCloseTimer()
    setClosing(false)
    hotspotHoverRef.current = undefined
    hotspotSelectRef.current = undefined
    setContent(null)
  }, [clearCloseTimer])

  const handleHotspotHover = useCallback(
    (hotspot: MediaHotspotCopy) => hotspotHoverRef.current?.(hotspot),
    [],
  )

  const handleHotspotSelect = useCallback(
    (hotspot: MediaHotspotCopy) => hotspotSelectRef.current?.(hotspot),
    [],
  )

  // Plays the closing animation first; the dialog is removed when it ends.
  const requestClose = useCallback(() => {
    if (closeTimerRef.current !== null) return

    if (prefersReducedMotion()) {
      finishClose()
      return
    }

    setClosing(true)
    closeTimerRef.current = window.setTimeout(finishClose, CLOSE_DURATION_MS)
  }, [finishClose])

  useEffect(() => clearCloseTimer, [clearCloseTimer])

  // Close when something that must appear on top, such as the journal, asks for room.
  const isOpen = content !== null
  useEffect(
    () =>
      isOpen ? subscribeToCloseTransientOverlays(requestClose) : undefined,
    [isOpen, requestClose],
  )

  const value = useMemo(
    () => ({ isOpen, openMessage, openImage, openModel }),
    [isOpen, openImage, openMessage, openModel],
  )

  return (
    <MediaViewerContext.Provider value={value}>
      {children}
      <MediaViewerDialog
        content={content}
        origin={origin}
        isClosing={isClosing}
        onRequestClose={requestClose}
        onHotspotHover={handleHotspotHover}
        onHotspotSelect={handleHotspotSelect}
      />
    </MediaViewerContext.Provider>
  )
}
