/**
  File: audio.ts | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Audio files, cover art, and journal-step ids for the wildlife listening clips.
  - Titles and descriptions live in module.wildlifeFinder.json under listen.tracks.

  Usage:
  - Activity and journal components hand these tracks to the shared audio player.

  Notes:
  - Four listening steps contribute to one main journal checkpoint.
 */

// Application code
import type { TrackMediaAssetDefinition } from '@/modules/types'
import { narrationCoverImage, redFoxCoverImage, songCoverImage } from './images'

// Assets
import narrationSrc from '../assets/audio-narration.m4a'
import redFoxSrc from '../assets/audio-red-fox.mp3'
import songSrc from '../assets/audio-song.mp3'

// Application code
import {
  foxNarrationFinishedStep,
  foxRedFoxSoundStartedStep,
  foxSongFinishedStep,
  foxSongStartedStep,
} from '../journal/steps'

// Test song; the journal records when listening starts and finishes.
export const foxSongAsset = {
  type: 'track',
  track: {
    type: 'audio',
    id: 'foxes-of-alberta-song',
    src: songSrc,
    title: 'listen.tracks.song.title',
    subtitle: 'title',
    coverArt: songCoverImage.src,
    translation: {
      namespace: 'wildlifeFinder',
      titleKey: 'listen.tracks.song.title',
      subtitleKey: 'title',
    },
  },
} satisfies TrackMediaAssetDefinition

// Short narration; the journal records when playback finishes.
export const foxNarrationAsset = {
  type: 'track',
  track: {
    type: 'audio',
    id: 'foxes-of-alberta-narration',
    src: narrationSrc,
    title: 'listen.tracks.narration.title',
    subtitle: 'title',
    coverArt: narrationCoverImage.src,
    translation: {
      namespace: 'wildlifeFinder',
      titleKey: 'listen.tracks.narration.title',
      subtitleKey: 'title',
    },
  },
} satisfies TrackMediaAssetDefinition

// Red fox sound recording; the journal records when playback starts.
export const redFoxSoundAsset = {
  type: 'track',
  track: {
    type: 'audio',
    id: 'foxes-of-alberta-red-fox-sound',
    src: redFoxSrc,
    title: 'listen.tracks.redFoxSound.title',
    subtitle: 'title',
    coverArt: redFoxCoverImage.src,
    translation: {
      namespace: 'wildlifeFinder',
      titleKey: 'listen.tracks.redFoxSound.title',
      subtitleKey: 'title',
    },
  },
} satisfies TrackMediaAssetDefinition

// Tracks shown in the listening activity, paired with their journal steps.
export const foxesOfAlbertaTracks = [
  {
    key: 'song',
    asset: foxSongAsset,
    startStepId: foxSongStartedStep,
    endStepId: foxSongFinishedStep,
  },
  {
    key: 'narration',
    asset: foxNarrationAsset,
    endStepId: foxNarrationFinishedStep,
  },
  {
    key: 'redFoxSound',
    asset: redFoxSoundAsset,
    startStepId: foxRedFoxSoundStartedStep,
  },
] as const
