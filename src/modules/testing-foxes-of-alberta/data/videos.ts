/**
  File: videos.ts | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 14, 2026

  Description:
  - YouTube videos shown in the wildlife expedition's media section.

  Usage:
  - Rendered through the shared media queue and player.

  Notes:
  - YouTube thumbnails use the public hqdefault image endpoint.
 */

// Application code
import type { TrackMediaAssetDefinition } from '@/modules/types'

// YouTube video about Alberta's foxes, shared by the activity and journal.
export const foxesOfAlbertaVideo = {
  type: 'track',
  track: {
    type: 'youtube',
    id: 'foxes-of-alberta-video',
    videoId: '1VJBWTypVNU',
    title: 'listen.videoTitle',
    subtitle: 'title',
    coverArt: 'https://img.youtube.com/vi/1VJBWTypVNU/hqdefault.jpg',
    translation: {
      namespace: 'wildlifeFinder',
      titleKey: 'listen.videoTitle',
      subtitleKey: 'title',
    },
  },
} satisfies TrackMediaAssetDefinition
