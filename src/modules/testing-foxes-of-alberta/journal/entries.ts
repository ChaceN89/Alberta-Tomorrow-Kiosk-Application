/**
  File: entries.ts | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Configure every wildlife checkpoint's journal media attachments.

  Usage:
  - Registered by the wildlife module definition; entry copy stays in locales.

  Notes:
  - An empty media array means the journal entry contains text only.
 */
import type { JournalEntryDefinition } from '@/modules/types'
import {
  foxFamilyImageCheckpoint,
  foxFieldListCheckpoint,
  foxFieldMessageCheckpoint,
  foxNarrationFinishedCheckpoint,
  foxRedFoxSoundStartedCheckpoint,
  foxSongFinishedCheckpoint,
  foxSongStartedCheckpoint,
  foxesOfAlbertaCheckpoints,
  foxesVideoFinishedCheckpoint,
  redFoxDietQuizQuestionCheckpoint,
  redFoxSoundQuizQuestionCheckpoint,
  swiftFoxHabitatQuizQuestionCheckpoint,
} from './checkpoints'
import {
  foxNarrationAsset,
  foxSongAsset,
  redFoxSoundAsset,
} from '../data/audio'
import { foxesOfAlbertaVideo } from '../data/videos'
import { foxDenImage, foxFamilyImage } from '../data/images'
import { foxFieldList, foxFieldMessage } from '../data/messages'

export const foxesJournalEntries = {
  [foxSongStartedCheckpoint]: {
    media: [foxSongAsset],
  },
  [foxSongFinishedCheckpoint]: {
    media: [foxSongAsset],
  },
  [foxNarrationFinishedCheckpoint]: {
    media: [foxNarrationAsset],
  },
  [foxRedFoxSoundStartedCheckpoint]: {
    media: [redFoxSoundAsset],
  },
  [foxesVideoFinishedCheckpoint]: {
    media: [foxesOfAlbertaVideo],
  },
  [foxFieldMessageCheckpoint]: {
    media: [foxFieldMessage],
  },
  [foxFieldListCheckpoint]: {
    media: [foxFieldList, foxDenImage],
  },
  [foxFamilyImageCheckpoint]: {
    media: [foxFamilyImage],
  },
  [swiftFoxHabitatQuizQuestionCheckpoint]: { media: [] },
  [redFoxDietQuizQuestionCheckpoint]: { media: [] },
  [redFoxSoundQuizQuestionCheckpoint]: { media: [] },
} satisfies Record<
  (typeof foxesOfAlbertaCheckpoints)[number],
  JournalEntryDefinition
>
