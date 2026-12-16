/**
  File: entries.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure each testing journal entry's media and the checkpoints that complete it.

  Usage:
  - Registered by the testing module definition; entry copy stays in the locale files.

  Notes:
  - Covers one-to-one entries, a one-to-many entry, optional discoveries, and a flashlight tool.
  - Quiz and activity entries have no media; their checkpoints are reached elsewhere.
 */

// Application code
import type { JournalEntryDefinition } from '@/modules/types'
import {
  activityCompletedCheckpoint,
  advancedQuizPassedCheckpoint,
  basicsQuizPassedCheckpoint,
  denDenCheckpoint,
  denEntranceOneCheckpoint,
  denEntranceTwoCheckpoint,
  denFoodChamberCheckpoint,
  denSearchCheckpoints,
  fieldNoteOpenedCheckpoint,
  fieldworkVisitedCheckpoint,
  foxFamilyViewedCheckpoint,
  listeningCheckpoints,
  mapPoiVisitedCheckpoint,
  narrationFinishedCheckpoint,
  oilBarrelViewedCheckpoint,
  redFoxSoundStartedCheckpoint,
  songFinishedCheckpoint,
  songStartedCheckpoint,
  videoFinishedCheckpoint,
} from './checkpoints'
import { narrationAsset, redFoxSoundAsset, songAsset } from '../data/audio'
import { foxDenFlashlightImage, foxFamilyImage } from '../data/images'
import { foxFieldMessage } from '../data/messages'
import { oilBarrelModelAsset } from '../data/models'
import { testingVideo } from '../data/videos'

export const testingJournalEntries = {
  // Reached by selecting the module map's single point of interest.
  'map-poi': {
    media: [],
    requiredCheckpoints: [mapPoiVisitedCheckpoint],
  },
  // One entry, four required checkpoints: a one-to-many listening list.
  listening: {
    media: [
      {
        ...songAsset,
        checkpoints: {
          onStart: songStartedCheckpoint,
          onEnd: songFinishedCheckpoint,
        },
      },
      {
        ...narrationAsset,
        checkpoints: { onEnd: narrationFinishedCheckpoint },
      },
      {
        ...redFoxSoundAsset,
        checkpoints: { onStart: redFoxSoundStartedCheckpoint },
      },
    ],
    requiredCheckpoints: listeningCheckpoints,
  },
  // One-to-one: opening the message completes the entry.
  'field-note': {
    media: [
      {
        ...foxFieldMessage,
        checkpoints: { onOpen: fieldNoteOpenedCheckpoint },
      },
    ],
    requiredCheckpoints: [fieldNoteOpenedCheckpoint],
  },
  // One-to-one with optional discoveries: the hotspots are not required.
  'fox-family': {
    media: [
      {
        ...foxFamilyImage,
        checkpoints: { onOpen: foxFamilyViewedCheckpoint },
      },
    ],
    requiredCheckpoints: [foxFamilyViewedCheckpoint],
  },
  // Every hotspot in the flashlight search is required.
  'den-search': {
    media: [foxDenFlashlightImage],
    requiredCheckpoints: denSearchCheckpoints,
    tool: {
      type: 'flashlightImageFinder',
      instructions: 'den.instructions',
      targetLabels: {
        [denDenCheckpoint]: 'den.targets.den',
        [denFoodChamberCheckpoint]: 'den.targets.foodChamber',
        [denEntranceOneCheckpoint]: 'den.targets.entrance1',
        [denEntranceTwoCheckpoint]: 'den.targets.entrance2',
      },
    },
  },
  // One-to-one: opening the 3D model completes the entry.
  'oil-barrel': {
    media: [
      {
        ...oilBarrelModelAsset,
        checkpoints: { onOpen: oilBarrelViewedCheckpoint },
      },
    ],
    requiredCheckpoints: [oilBarrelViewedCheckpoint],
  },
  // One-to-one: watching the video to the end completes the entry.
  video: {
    media: [
      {
        ...testingVideo,
        checkpoints: { onEnd: videoFinishedCheckpoint },
      },
    ],
    requiredCheckpoints: [videoFinishedCheckpoint],
  },
  // Reached from the testing activity page.
  activity: {
    media: [],
    requiredCheckpoints: [activityCompletedCheckpoint],
  },
  // Reached from the fieldwork stub.
  fieldwork: {
    media: [],
    requiredCheckpoints: [fieldworkVisitedCheckpoint],
  },
  // Each quiz has one pass checkpoint, reached by the quiz system.
  'basics-quiz': {
    media: [],
    requiredCheckpoints: [basicsQuizPassedCheckpoint],
  },
  'advanced-quiz': {
    media: [],
    requiredCheckpoints: [advancedQuizPassedCheckpoint],
  },
} satisfies Record<string, JournalEntryDefinition>
