/**
  File: audio.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the testing module's sample audio tracks and their cover art.

  Usage:
  - The developer page and the testing module's journal entries hand these to the shared audio player.

  Notes:
  - Titles live in module.testing.json under media.audio.
 */

// Application code
import type { TrackMediaAssetDefinition } from '@/modules/types'
import { narrationCoverImage, redFoxCoverImage, songCoverImage } from './images'

// Assets
import narrationSrc from '@/assets/devAssets/audio/audio-narration.m4a'
import redFoxSrc from '@/assets/devAssets/audio/audio-red-fox.mp3'
import songSrc from '@/assets/devAssets/audio/audio-song.mp3'

// Sample song with cover art.
export const songAsset = {
  type: 'track',
  track: {
    type: 'audio',
    id: 'testing-song',
    src: songSrc,
    title: 'media.audio.song',
    subtitle: 'title',
    coverArt: songCoverImage.src,
    translation: {
      namespace: 'testing',
      titleKey: 'media.audio.song',
      subtitleKey: 'title',
    },
  },
} satisfies TrackMediaAssetDefinition

// Short narration sample.
export const narrationAsset = {
  type: 'track',
  track: {
    type: 'audio',
    id: 'testing-narration',
    src: narrationSrc,
    title: 'media.audio.narration',
    subtitle: 'title',
    coverArt: narrationCoverImage.src,
    translation: {
      namespace: 'testing',
      titleKey: 'media.audio.narration',
      subtitleKey: 'title',
    },
  },
} satisfies TrackMediaAssetDefinition

// Animal sound recording sample.
export const redFoxSoundAsset = {
  type: 'track',
  track: {
    type: 'audio',
    id: 'testing-red-fox-sound',
    src: redFoxSrc,
    title: 'media.audio.redFoxSound',
    subtitle: 'title',
    coverArt: redFoxCoverImage.src,
    translation: {
      namespace: 'testing',
      titleKey: 'media.audio.redFoxSound',
      subtitleKey: 'title',
    },
  },
} satisfies TrackMediaAssetDefinition
