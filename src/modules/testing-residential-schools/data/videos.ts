/**
  File: videos.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define the YouTube video shown from the St. Albert map information panel.

  Usage:
  - The map info panel and journal replay action use this shared track.

  Notes:
  - The thumbnail uses YouTube's standard hqdefault image endpoint.
 */

// Application code
import type { TrackMediaAssetDefinition } from '@/modules/types'
import { defineImageMediaAsset } from '@/modules/defineImageMediaAsset'

const stAlbertYouTubeThumbnailSrc =
  'https://img.youtube.com/vi/CEmbcJ_2oPA/hqdefault.jpg'

// YouTube video associated with the St. Albert location.
export const stAlbertYouTubeTrack = {
  type: 'track',
  track: {
    type: 'youtube',
    id: 'residential-schools-st-albert-video',
    videoId: 'CEmbcJ_2oPA',
    title: 'Residential school video',
    subtitle: 'Residential schools in Alberta',
    coverArt: stAlbertYouTubeThumbnailSrc,
    translation: {
      namespace: 'residentialSchool',
      titleKey: 'activity.media.stAlbertVideo.title',
      subtitleKey: 'title',
    },
  },
} satisfies TrackMediaAssetDefinition

// YouTube thumbnail shared as image media in the St. Albert location content.
export const stAlbertYouTubeThumbnail = defineImageMediaAsset({
  type: 'image',
  src: stAlbertYouTubeThumbnailSrc,
})
