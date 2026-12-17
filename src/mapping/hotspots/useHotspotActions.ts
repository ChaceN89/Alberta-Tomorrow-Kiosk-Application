/**
  File: useHotspotActions.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Run what happens when a map hotspot is opened and record the checkpoints it reaches.

  Usage:
  - Called by MapHotspotLayer with the module and the hotspots of the active study area.

  Notes:
  - A hotspot is found when its own checkpoint is reached; see hotspotProgress.
  - Viewer and flashlight progress comes from their own callbacks, so this never reads their state.
 */

// React
import { useMemo, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import type { MediaHotspotCopy } from '@/module-tools/media-viewer/provider/types'
import type { LearningModule } from '@/modules/types'
import {
  translateMediaHotspots,
  translateMessageViewerContent,
} from '@/modules/utils/translateMediaHotspots'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { getInnerCheckpointIds } from './hotspotProgress'
import type { MapHotspotDefinition } from './types'

export function useHotspotActions(module: LearningModule) {
  const { i18n } = useTranslation()
  const { openImage, openMessage, openModel } = useMediaViewer()
  const { reachCheckpoint, getReachedCheckpoints } = useExpeditionProgress()
  const [tooltipId, setTooltipId] = useState<string | null>(null)
  const [flashlightId, setFlashlightId] = useState<string | null>(null)

  // Viewer callbacks outlive a render, so seen inner hotspots are tracked here, not in `reached`.
  const seenInnerIds = useRef(new Set<string>())
  const reached = useMemo(
    () => new Set(getReachedCheckpoints(module.id)),
    [getReachedCheckpoints, module.id],
  )
  const translate = (key: string) =>
    i18n.t(key, { ns: module.translationNamespace, defaultValue: key })

  // Function: Save a seen inner hotspot, and the hotspot itself once all of them are seen.
  const markInnerSeen = (hotspot: MapHotspotDefinition, innerId: string) => {
    reachCheckpoint(module.id, innerId)
    seenInnerIds.current.add(innerId)
    const inner = getInnerCheckpointIds(hotspot.action)
    if (inner.every((id) => seenInnerIds.current.has(id) || reached.has(id))) {
      reachCheckpoint(module.id, hotspot.checkpointId)
    }
  }

  const openMedia = (
    hotspot: MapHotspotDefinition,
    action: Extract<MapHotspotDefinition['action'], { type: 'media' }>,
    origin?: Element | null,
  ) => {
    const { media } = action
    const onInnerSeen = (inner: MediaHotspotCopy) => {
      if (inner.checkpointId) markInnerSeen(hotspot, inner.checkpointId)
    }
    const options = {
      origin,
      onOpen:
        action.foundWhen === 'opened'
          ? () => reachCheckpoint(module.id, hotspot.checkpointId)
          : undefined,
      onHotspotHover: onInnerSeen,
      onHotspotSelect: onInnerSeen,
    }

    if (media.type === 'image') {
      openImage(
        {
          title: media.viewer
            ? translate(media.viewer.title)
            : translate(hotspot.titleKey),
          description: media.viewer ? translate(media.viewer.description) : '',
          alt: media.viewer
            ? translate(media.viewer.alt)
            : media.alt
              ? translate(media.alt)
              : '',
          src: media.src,
          hotspots: translateMediaHotspots(media.hotspots, translate),
        },
        options,
      )
    } else if (media.type === 'message') {
      openMessage(
        translateMessageViewerContent(media.content, translate),
        options,
      )
    } else {
      openModel(
        {
          ...media.content,
          title: translate(media.content.title),
          description: media.content.description
            ? translate(media.content.description)
            : undefined,
          hotspots: translateMediaHotspots(media.content.hotspots, translate),
        },
        options,
      )
    }
  }

  // Function: Open a hotspot the way its action describes.
  const activate = (hotspot: MapHotspotDefinition, origin?: Element | null) => {
    const { action } = hotspot
    setTooltipId(action.type === 'tooltip' ? hotspot.id : null)
    setFlashlightId(action.type === 'flashlight' ? hotspot.id : null)

    if (action.type === 'tooltip')
      reachCheckpoint(module.id, hotspot.checkpointId)
    if (action.type === 'media') openMedia(hotspot, action, origin)
  }

  return {
    reached,
    translate,
    tooltipId,
    flashlightId,
    activate,
    markInnerSeen,
    closeTooltip: () => setTooltipId(null),
    closeFlashlight: () => setFlashlightId(null),
  }
}
