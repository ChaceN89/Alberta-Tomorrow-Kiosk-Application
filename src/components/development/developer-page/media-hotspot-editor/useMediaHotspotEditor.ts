/**
  File: useMediaHotspotEditor.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Own draft state, sample content, and preview actions for hotspot setup.

  Usage:
  - Used by MediaHotspotEditor to coordinate type-specific placement stages.

  Notes:
  - Changing the media type discards unsaved points to prevent mixed formats.
 */

// React
import { useRef, useState, type MouseEvent } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import type { ImageMediaAssetDefinition } from '@/modules/types'
import {
  translateMediaHotspots,
  translateMessageViewerContent,
} from '@/modules/utils/translateMediaHotspots'
import { editorMedia } from './editorMedia'
import { formatHotspotStructure } from './hotspotStructure'
import type {
  HotspotEditorDraft,
  HotspotEditorMarkerDraft,
  HotspotEditorMediaType,
  HotspotEditorPoint2D,
  HotspotEditorPoint3D,
} from './types'

export function useMediaHotspotEditor() {
  const { i18n } = useTranslation('global')
  const { openImage, openMessage, openModel } = useMediaViewer()
  const [mediaType, setMediaType] = useState<HotspotEditorMediaType>('image')
  const [drafts, setDrafts] = useState<HotspotEditorDraft[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [copyStatus, setCopyStatus] = useState<'copied' | 'error' | null>(null)
  const nextIdRef = useRef(1)

  const imageAsset: ImageMediaAssetDefinition = editorMedia.image.asset
  const messageAsset = editorMedia.message.asset
  const modelAsset = editorMedia.model.asset
  const imageDrafts = drafts.filter((draft) => draft.mediaType === 'image')
  const messageDrafts = drafts.filter((draft) => draft.mediaType === 'message')
  const modelDrafts = drafts.filter((draft) => draft.mediaType === 'model')
  const imageHotspots: HotspotEditorMarkerDraft[] = imageDrafts.map(
    ({ draftId, hotspot }) => ({
      draftId,
      position: hotspot.position,
    }),
  )
  const previewImageHotspots = imageDrafts.map(({ draftId, hotspot }) => ({
    ...hotspot,
    id: draftId,
  }))
  const messageHotspots: HotspotEditorMarkerDraft[] = messageDrafts.map(
    ({ draftId, hotspot }) => ({
      draftId,
      position: hotspot.position,
    }),
  )
  const previewMessageHotspots = messageDrafts.map(({ draftId, hotspot }) => ({
    ...hotspot,
    id: draftId,
  }))
  const modelHotspots = modelDrafts.map(({ draftId, hotspot }) => ({
    ...hotspot,
    id: draftId,
  }))
  const hotspotStructure = formatHotspotStructure(mediaType, drafts)
  const translateImage = (key: string) =>
    i18n.t(key, {
      lng: 'en',
      ns: editorMedia.image.translationNamespace,
      defaultValue: key,
    })
  const translateMessage = (key: string) =>
    i18n.t(key, {
      lng: 'en',
      ns: editorMedia.message.translationNamespace,
      defaultValue: key,
    })
  const translateModel = (key: string) =>
    i18n.t(key, {
      lng: 'en',
      ns: editorMedia.model.translationNamespace,
      defaultValue: key,
    })
  const messageContent = translateMessageViewerContent(
    messageAsset.content,
    translateMessage,
  )
  const modelContent = {
    ...modelAsset.content,
    title: translateModel(modelAsset.content.title),
    description: modelAsset.content.description
      ? translateModel(modelAsset.content.description)
      : undefined,
    hotspots: modelHotspots,
  }
  const imageTitle = imageAsset.viewer?.title
    ? translateImage(imageAsset.viewer.title)
    : 'Image'
  const imageDescription = imageAsset.viewer?.description
    ? translateImage(imageAsset.viewer.description)
    : ''
  const imageAlt = imageAsset.viewer?.alt
    ? translateImage(imageAsset.viewer.alt)
    : imageAsset.alt
      ? translateImage(imageAsset.alt)
      : ''
  const existingImageHotspots =
    translateMediaHotspots(imageAsset.hotspots, translateImage) ?? []
  const existingIds =
    mediaType === 'image'
      ? imageAsset.hotspots.map((hotspot) => hotspot.id)
      : mediaType === 'message'
        ? (messageContent.hotspots ?? []).map((hotspot) => hotspot.id)
        : (modelAsset.content.hotspots ?? []).map((hotspot) => hotspot.id)
  const placementInstructions =
    mediaType === 'image'
      ? 'Click the image to place a point; its coordinates are normalized to the image.'
      : mediaType === 'message'
        ? 'Click the message paper to place an overlay point. Its popup stays separate from the message text.'
        : 'Click a visible surface of the model to capture its original local x, y, and z coordinates.'

  const addDraft = (draft: HotspotEditorDraft) => {
    setDrafts((current) => [...current, draft])
    setSelectedId(draft.draftId)
    setCopyStatus(null)
  }

  const resetDrafts = () => {
    setDrafts([])
    setSelectedId(null)
    setCopyStatus(null)
    nextIdRef.current = 1
  }

  const removeDraft = (draftId: string) => {
    setDrafts((current) => current.filter((draft) => draft.draftId !== draftId))
    setCopyStatus(null)
    setSelectedId((current) => (current === draftId ? null : current))
  }

  const updateDraftId = (draftId: string, id: string) => {
    setDrafts((current) =>
      current.map((draft) => {
        if (draft.draftId !== draftId) return draft
        if (draft.mediaType === 'image') {
          return { ...draft, hotspot: { ...draft.hotspot, id } }
        }
        if (draft.mediaType === 'message') {
          return { ...draft, hotspot: { ...draft.hotspot, id } }
        }
        return { ...draft, hotspot: { ...draft.hotspot, id } }
      }),
    )
    setCopyStatus(null)
  }

  const updateJournalDiscoveryId = (
    draftId: string,
    journalDiscoveryId: string,
  ) => {
    setDrafts((current) =>
      current.map((draft) => {
        if (draft.draftId !== draftId) return draft
        const nextDiscoveryId = journalDiscoveryId.trim() || undefined
        if (draft.mediaType === 'image') {
          return {
            ...draft,
            hotspot: { ...draft.hotspot, journalDiscoveryId: nextDiscoveryId },
          }
        }
        if (draft.mediaType === 'message') {
          return {
            ...draft,
            hotspot: { ...draft.hotspot, journalDiscoveryId: nextDiscoveryId },
          }
        }
        return {
          ...draft,
          hotspot: { ...draft.hotspot, journalDiscoveryId: nextDiscoveryId },
        }
      }),
    )
    setCopyStatus(null)
  }

  const addImageHotspot = (position: HotspotEditorPoint2D) => {
    const number = nextIdRef.current++
    addDraft({
      draftId: `editor-draft-${number}`,
      mediaType: 'image',
      hotspot: {
        id: `hotspot-${number}`,
        description: `Temporary test point at x ${position.x.toFixed(3)}, y ${position.y.toFixed(3)}.`,
        position,
      },
    })
  }

  const addMessageHotspot = (position: HotspotEditorPoint2D) => {
    const number = nextIdRef.current++
    addDraft({
      draftId: `editor-draft-${number}`,
      mediaType: 'message',
      hotspot: {
        id: `hotspot-${number}`,
        description: `Temporary test point at x ${position.x.toFixed(3)}, y ${position.y.toFixed(3)} on the message.`,
        position,
      },
    })
  }

  const addModelHotspot = (position: HotspotEditorPoint3D) => {
    const number = nextIdRef.current++
    addDraft({
      draftId: `editor-draft-${number}`,
      mediaType: 'model',
      hotspot: {
        id: `hotspot-${number}`,
        description: `Temporary test point at model coordinates x ${position.x.toFixed(3)}, y ${position.y.toFixed(3)}, z ${position.z.toFixed(3)}.`,
        position,
      },
    })
  }

  const changeMediaType = (nextMediaType: HotspotEditorMediaType) => {
    setMediaType(nextMediaType)
    resetDrafts()
  }

  const copyHotspotStructure = async () => {
    try {
      await navigator.clipboard.writeText(hotspotStructure)
      setCopyStatus('copied')
    } catch (error) {
      console.error('Could not copy hotspot structure to the clipboard.', error)
      setCopyStatus('error')
    }
  }

  const openPreview = (event: MouseEvent<HTMLButtonElement>) => {
    const origin = { origin: event.currentTarget }

    if (mediaType === 'image') {
      openImage(
        {
          src: imageAsset.src,
          title: imageTitle,
          description: imageDescription,
          alt: imageAlt,
          hotspots: [...existingImageHotspots, ...previewImageHotspots],
        },
        origin,
      )
      return
    }

    if (mediaType === 'message') {
      openMessage(
        { ...messageContent, hotspots: previewMessageHotspots },
        origin,
      )
      return
    }

    openModel(modelContent, origin)
  }

  return {
    mediaType,
    drafts,
    selectedId,
    copyStatus,
    imageSrc: imageAsset.src,
    imageAlt,
    existingImageHotspots,
    existingIds,
    imageHotspots,
    messageHotspots,
    messageContent,
    modelContent,
    hotspotStructure,
    placementInstructions,
    setSelectedId,
    addImageHotspot,
    addMessageHotspot,
    addModelHotspot,
    updateDraftId,
    updateJournalDiscoveryId,
    changeMediaType,
    resetDrafts,
    removeDraft,
    copyHotspotStructure,
    openPreview,
  }
}
