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
import type { JournalEntryDefinition } from '@/modules/types'
import {
  lesserSlaveLakeAudioFinishedCheckpoint,
  lesserSlaveLakeSchoolPoiSelectedCheckpoint,
  residentialSchoolCheckpoints,
  stAlbertYouvilleMessageOpenedCheckpoint,
  stAlbertYouvilleSchoolPoiSelectedCheckpoint,
  stAlbertYouvilleVideoFinishedCheckpoint,
  stMarysBloodSchoolAudioFinishedCheckpoint,
  stMarysBloodSchoolPhotoViewedCheckpoint,
  stMarysBloodSchoolPoiSelectedCheckpoint,
} from './checkpoints'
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
  // checkpoint for St. Mary's Blood POI - visit the POI location to unlock
  [stMarysBloodSchoolPoiSelectedCheckpoint]: {
    media: [bloodSchoolLandscape],
  },
  [stMarysBloodSchoolPhotoViewedCheckpoint]: {
    media: [bloodSchoolChildrenPhoto],
  },
  [stMarysBloodSchoolAudioFinishedCheckpoint]: {
    media: [bloodSchoolAudioAsset],
  },
  [stAlbertYouvilleSchoolPoiSelectedCheckpoint]: {
    media: [stAlbertRiverValley],
  },
  [stAlbertYouvilleVideoFinishedCheckpoint]: {
    media: [stAlbertYouTubeTrack, stAlbertYouTubeThumbnail],
  },
  [stAlbertYouvilleMessageOpenedCheckpoint]: {
    media: [stAlbertSampleMessage],
  },
  [lesserSlaveLakeSchoolPoiSelectedCheckpoint]: {
    media: [lesserSlaveLakeLandscape],
  },
  [lesserSlaveLakeAudioFinishedCheckpoint]: {
    media: [lesserSlaveLakeAudioAsset, lesserSlaveLakeAudioCover],
  },
} satisfies Record<
  (typeof residentialSchoolCheckpoints)[number],
  JournalEntryDefinition
>
