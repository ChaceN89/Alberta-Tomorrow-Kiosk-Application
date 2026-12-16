/**
  File: messages.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define the fictional test message and its supplied image.

  Usage:
  - The map info panel and journal message viewer resolve the locale keys.

  Notes:
  - The note is explicitly identified as fictional, not as a historical record or testimony.
 */

// Application code
import type { MessageMediaAssetDefinition } from '@/modules/types'
import { stAlbertSchoolPhoto } from './images'

// Fictional sample note with a supplied building photo, included to test the message viewer.
export const stAlbertSampleMessage = {
  type: 'message',
  content: {
    title: 'activity.media.stAlbertMessage.title',
    subtitle: 'activity.media.stAlbertMessage.subtitle',
    message: 'activity.media.stAlbertMessage.body',
    images: [{ src: stAlbertSchoolPhoto.src, alt: stAlbertSchoolPhoto.alt }],
    hotspots: [] as const,
  },
  thumbnail: stAlbertSchoolPhoto.src,
} as const satisfies MessageMediaAssetDefinition
