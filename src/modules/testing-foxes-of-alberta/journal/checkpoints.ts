/**
  File: checkpoints.ts | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define every wildlife checkpoint id and its journal ordering.

  Usage:
  - Activity and media data import these constants.

  Notes:
  - Keep each id aligned with its localized journal entry.
 */
export const foxAudioListeningCheckpoint = 'foxes-audio-listening-completed'
export const foxesVideoFinishedCheckpoint = 'foxes-video-finished'
export const foxFieldMessageCheckpoint = 'fox-field-message-opened'
export const foxFieldListCheckpoint = 'fox-field-list-opened'
export const foxFamilyImageCheckpoint = 'fox-family-image-opened'
export const foxDenFlashlightOpenedCheckpoint = 'fox-den-flashlight-opened'
export const foxesQuizCompletedCheckpoint = 'foxes-quiz-completed'

export const foxesOfAlbertaCheckpoints = [
  foxAudioListeningCheckpoint,
  foxesVideoFinishedCheckpoint,
  foxFieldMessageCheckpoint,
  foxFieldListCheckpoint,
  foxFamilyImageCheckpoint,
  foxDenFlashlightOpenedCheckpoint,
  foxesQuizCompletedCheckpoint,
] as const
