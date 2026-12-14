/**
  File: steps.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define the four required listening steps for the fox audio journal entry.

  Usage:
  - Used by the audio activity, journal manifest, and localized journal entry.

  Notes:
  - These steps contribute to one main audio checkpoint.
 */
export const foxSongStartedStep = 'fox-song-started'
export const foxSongFinishedStep = 'fox-song-finished'
export const foxNarrationFinishedStep = 'fox-narration-finished'
export const foxRedFoxSoundStartedStep = 'fox-red-fox-sound-started'

export const foxAudioListeningSteps = [
  foxSongStartedStep,
  foxSongFinishedStep,
  foxNarrationFinishedStep,
  foxRedFoxSoundStartedStep,
] as const
