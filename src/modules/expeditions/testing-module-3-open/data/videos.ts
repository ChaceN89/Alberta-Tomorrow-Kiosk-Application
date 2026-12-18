/**
  File: videos.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Provide the open-flow module's sample YouTube activity.

  Usage:
  - The Module 3 activity page opens this track in the shared media player.

  Notes:
  - Watching to the end reaches the module's video checkpoint.
 */
import type { TrackMediaAssetDefinition } from '@/modules/types'

export const openActivityVideo = {
  type: 'track',
  track: {
    type: 'youtube',
    id: 'open-module-video',
    videoId: '9o7hMbkFhvY',
    title: 'media.video.title',
    subtitle: 'title',
    coverArt: 'https://img.youtube.com/vi/9o7hMbkFhvY/hqdefault.jpg',
    translation: {
      namespace: 'testingThree',
      titleKey: 'media.video.title',
      subtitleKey: 'title',
    },
  },
} satisfies TrackMediaAssetDefinition
