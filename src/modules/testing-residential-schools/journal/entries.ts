/**
  File: entries.ts | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Configure every residential-schools checkpoint's journal media attachments.

  Usage:
  - Registered by the module definition; entry copy stays in locales.

  Notes:
  - POI descriptions and media captions remain in the module locale files.
 */

// Application code
import type { JournalEntryDefinition } from '@/modules/types'
import {
  lesserSlaveLakeSchoolPoiSelectedCheckpoint,
  stAlbertYouvilleSchoolPoiSelectedCheckpoint,
  stMarysBloodSchoolPoiSelectedCheckpoint,
  residentialSchoolCheckpoints,
} from './checkpoints'
import {
  lesserSlaveLakeAudioFinishedStep,
  stAlbertYouvilleMessageOpenedStep,
  stAlbertYouvilleVideoFinishedStep,
  stMarysBloodSchoolAudioFinishedStep,
  stMarysBloodSchoolPhotoViewedStep,
} from './steps'
import { bloodSchoolAudioAsset, lesserSlaveLakeAudioAsset } from '../data/audio'
import { stAlbertSampleMessage } from '../data/messages'
import { stAlbertYouTubeThumbnail, stAlbertYouTubeTrack } from '../data/videos'
import {
  bloodSchoolChildrenPhoto,
  bloodSchoolLandscape,
  lesserSlaveLakeAudioCover,
  lesserSlaveLakeLandscape,
  stAlbertRiverValley,
} from '../data/images'

export const residentialSchoolJournalEntries = {
  // Completes after the learner opens the photo and finishes the audio for this POI.
  [stMarysBloodSchoolPoiSelectedCheckpoint]: {
    media: [
      bloodSchoolLandscape,
      {
        ...bloodSchoolChildrenPhoto,
        journalSteps: { onOpen: stMarysBloodSchoolPhotoViewedStep },
      },
      {
        ...bloodSchoolAudioAsset,
        journalSteps: { onEnd: stMarysBloodSchoolAudioFinishedStep },
      },
    ],
    requiredSteps: [
      stMarysBloodSchoolPhotoViewedStep,
      stMarysBloodSchoolAudioFinishedStep,
    ],
  },
  // Completes after the learner finishes the video and opens the sample message.
  [stAlbertYouvilleSchoolPoiSelectedCheckpoint]: {
    media: [
      stAlbertRiverValley,
      {
        ...stAlbertYouTubeTrack,
        journalSteps: { onEnd: stAlbertYouvilleVideoFinishedStep },
      },
      stAlbertYouTubeThumbnail,
      {
        ...stAlbertSampleMessage,
        journalSteps: { onOpen: stAlbertYouvilleMessageOpenedStep },
      },
    ],
    requiredSteps: [
      stAlbertYouvilleVideoFinishedStep,
      stAlbertYouvilleMessageOpenedStep,
    ],
  },
  // Completes after the learner finishes the audio for this POI.
  [lesserSlaveLakeSchoolPoiSelectedCheckpoint]: {
    media: [
      lesserSlaveLakeLandscape,
      {
        ...lesserSlaveLakeAudioAsset,
        journalSteps: { onEnd: lesserSlaveLakeAudioFinishedStep },
      },
      lesserSlaveLakeAudioCover,
    ],
    requiredSteps: [lesserSlaveLakeAudioFinishedStep],
  },
} satisfies Record<
  (typeof residentialSchoolCheckpoints)[number],
  JournalEntryDefinition
>
