/**
  File: hotspotStructure.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Format temporary hotspots as ready-to-copy asset code.

  Usage:
  - Used by MediaHotspotEditor when a developer copies the current draft.

  Notes:
  - Message and model hotspots are nested in their media definition's content.
 */

// Application code
import type {
  ImageViewerHotspot,
  MessageViewerHotspot,
  ModelViewerHotspot,
} from '@/module-tools/media-viewer/provider/types'
import type { HotspotEditorDraft, HotspotEditorMediaType } from './types'

function formatCodeString(value: string) {
  return `'${JSON.stringify(value).slice(1, -1).replaceAll("'", "\\'")}'`
}

function formatHotspotList<
  T extends {
    id: string
    description: string
    journalDiscoveryId?: string
  },
>(hotspots: readonly T[], formatPosition: (hotspot: T) => string) {
  if (hotspots.length === 0) return '  hotspots: [],'

  const entries = hotspots
    .map((hotspot) => {
      const journalDiscoveryId = hotspot.journalDiscoveryId?.trim()
      const journalDiscoveryLine = journalDiscoveryId
        ? `      journalDiscoveryId: ${formatCodeString(journalDiscoveryId)},\n`
        : ''

      return `    {
      id: ${formatCodeString(hotspot.id.trim())},
${journalDiscoveryLine}      description: '',
      ${formatPosition(hotspot)}
    },`
    })
    .join('\n')

  return `  hotspots: [
${entries}
  ],`
}

function getImageHotspots(drafts: HotspotEditorDraft[]): ImageViewerHotspot[] {
  return drafts.flatMap((draft) =>
    draft.mediaType === 'image' ? [draft.hotspot] : [],
  )
}

function getMessageHotspots(
  drafts: HotspotEditorDraft[],
): MessageViewerHotspot[] {
  return drafts.flatMap((draft) =>
    draft.mediaType === 'message' ? [draft.hotspot] : [],
  )
}

function getModelHotspots(drafts: HotspotEditorDraft[]): ModelViewerHotspot[] {
  return drafts.flatMap((draft) =>
    draft.mediaType === 'model' ? [draft.hotspot] : [],
  )
}

export function formatHotspotStructure(
  mediaType: HotspotEditorMediaType,
  drafts: HotspotEditorDraft[],
) {
  if (mediaType === 'image') {
    return formatHotspotList(
      getImageHotspots(drafts),
      ({ position }) =>
        `position: { x: ${position.x.toFixed(3)}, y: ${position.y.toFixed(3)} },`,
    )
  }

  if (mediaType === 'message') {
    return formatHotspotList(
      getMessageHotspots(drafts),
      ({ position }) =>
        `position: { x: ${position.x.toFixed(3)}, y: ${position.y.toFixed(3)} },`,
    )
  }

  return formatHotspotList(
    getModelHotspots(drafts),
    ({ position }) =>
      `position: { x: ${position.x.toFixed(3)}, y: ${position.y.toFixed(3)}, z: ${position.z.toFixed(3)} },`,
  )
}
