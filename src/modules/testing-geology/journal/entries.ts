/**
  File: entries.ts | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Configure every geology checkpoint's journal media attachments.

  Usage:
  - Registered by the geology module definition; entry copy stays in locales.

  Notes:
  - An empty media array means the journal entry contains text only.
 */
import type { JournalEntryDefinition } from '@/modules/types'
import {
  badlandsQuizQuestionCheckpoint,
  geologyCheckpoints,
  geologyNaturalLandscapesVideoStartedCheckpoint,
  geologyOilBarrelModelViewedCheckpoint,
  geologyQuizCompletedCheckpoint,
  glacialBoulderQuizQuestionCheckpoint,
  oilSandsQuizQuestionCheckpoint,
} from './checkpoints'
import { geologyVideos } from '../data/videos'
import { oilBarrelModelAsset } from '../data/models'
import { geologyLandscapeJournalImage } from '../data/images'

export const geologyJournalEntries = {
  [geologyOilBarrelModelViewedCheckpoint]: {
    media: [oilBarrelModelAsset],
  },
  [geologyNaturalLandscapesVideoStartedCheckpoint]: {
    media: [geologyVideos[0], geologyLandscapeJournalImage],
  },
  [geologyQuizCompletedCheckpoint]: {
    media: [geologyLandscapeJournalImage],
  },
  [badlandsQuizQuestionCheckpoint]: { media: [] },
  [glacialBoulderQuizQuestionCheckpoint]: { media: [] },
  [oilSandsQuizQuestionCheckpoint]: { media: [] },
} satisfies Record<(typeof geologyCheckpoints)[number], JournalEntryDefinition>
