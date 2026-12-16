/**
  File: audio.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define the two audio tracks and their completion checkpoints.

  Usage:
  - The map info panel and journal replay action use these shared tracks.

  Notes:
  - The Blood school track intentionally has no cover art to exercise the shared fallback.
 */

// Application code
import type { TrackMediaAssetDefinition } from '@/modules/types'
import { lesserSlaveLakeAudioCover } from './images'

// Assets
import bloodSchoolAudio from '../assets/blood-school-song.mp3'
import lesserSlaveLakeAudio from '../assets/lesser-slave-lake-ambient.mp3'

// Instrumental track for the St. Mary's location; intentionally uses the player fallback cover.
export const bloodSchoolAudioAsset = {
  type: 'track',
  track: {
    type: 'audio',
    id: 'residential-schools-blood-song',
    src: bloodSchoolAudio,
    title: 'Instrumental music',
    subtitle: 'Residential schools in Alberta',
    translation: {
      namespace: 'residentialSchool',
      titleKey: 'activity.media.bloodAudio.title',
      subtitleKey: 'title',
    },
  },
} satisfies TrackMediaAssetDefinition

// Ambient instrumental track for the Lesser Slave Lake location, with shared cover art.
export const lesserSlaveLakeAudioAsset = {
  type: 'track',
  track: {
    type: 'audio',
    id: 'residential-schools-lesser-slave-lake-ambient',
    src: lesserSlaveLakeAudio,
    coverArt: lesserSlaveLakeAudioCover.src,
    title: 'Ambient instrumental',
    subtitle: 'Residential schools in Alberta',
    translation: {
      namespace: 'residentialSchool',
      titleKey: 'activity.media.lesserSlaveLakeAudio.title',
      subtitleKey: 'title',
    },
  },
} satisfies TrackMediaAssetDefinition
