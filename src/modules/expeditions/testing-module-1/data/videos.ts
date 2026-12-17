/**
  File: videos.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the testing module's sample YouTube video.

  Usage:
  - The developer page and the testing module's journal entries render it through the shared media player.

  Notes:
  - YouTube thumbnails use the public hqdefault image endpoint.
 */

// Application code
import type { TrackMediaAssetDefinition } from '@/modules/types'

// YouTube sample video.
export const testingVideo = {
  type: 'track',
  track: {
    type: 'youtube',
    id: 'testing-video',
    videoId: '9o7hMbkFhvY',
    title: 'media.video.title',
    subtitle: 'title',
    coverArt: 'https://img.youtube.com/vi/9o7hMbkFhvY/hqdefault.jpg',
    translation: {
      namespace: 'testing',
      titleKey: 'media.video.title',
      subtitleKey: 'title',
    },
  },
} satisfies TrackMediaAssetDefinition
