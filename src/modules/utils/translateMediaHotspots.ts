/**
  File: translateMediaHotspots.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Resolve module translation keys on hotspot titles and descriptions.

  Usage:
  - Call when passing module-owned hotspot definitions to the shared media viewer.

  Notes:
  - Geometry and checkpoint metadata are preserved unchanged.
 */

// Application code
import type {
  MediaHotspotCopy,
  MessageViewerContent,
} from '@/module-tools/media-viewer/provider/types'

export function translateMediaHotspots<T extends MediaHotspotCopy>(
  hotspots: readonly T[] | undefined,
  translate: (key: string) => string,
): T[] | undefined {
  return hotspots?.map((hotspot) => ({
    ...hotspot,
    description: translate(hotspot.description),
  }))
}

export function translateMessageViewerContent(
  content: MessageViewerContent,
  translate: (key: string) => string,
): MessageViewerContent {
  return {
    ...content,
    title: translate(content.title),
    subtitle: content.subtitle ? translate(content.subtitle) : undefined,
    message: content.message ? translate(content.message) : undefined,
    blocks: content.blocks?.map((block) => ({
      ...block,
      text: translate(block.text),
    })),
    hotspots: translateMediaHotspots(content.hotspots, translate),
    images: content.images?.map((image) => ({
      ...image,
      alt: translate(image.alt),
    })),
  }
}
