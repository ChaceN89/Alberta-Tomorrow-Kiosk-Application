/**
  File: videos.ts | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 14, 2026

  Description:
  - YouTube media items shown in the geology activity.

  Usage:
  - Rendered through the shared media queue and player.

  Notes:
  - YouTube thumbnails use the public hqdefault image endpoint.
 */

// Application code
import type { TrackMediaAssetDefinition } from '@/modules/types'

// Natural Landscapes YouTube video shown in the geology activity.
export const geologyVideos = [
  {
    type: 'track',
    track: {
      type: 'youtube',
      id: 'geology-natural-landscapes',
      videoId: '9o7hMbkFhvY',
      title: 'Natural Landscapes. Alberta Tomorrow.',
      subtitle: 'Alberta Tomorrow',
      coverArt: 'https://img.youtube.com/vi/9o7hMbkFhvY/hqdefault.jpg',
      translation: {
        namespace: 'geology',
        titleKey: 'activity.media.videoTitle',
        subtitleKey: 'title',
      },
    },
  },
] satisfies readonly TrackMediaAssetDefinition[]
