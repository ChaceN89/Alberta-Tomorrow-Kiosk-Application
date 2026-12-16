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

// Application code
import type { JournalEntryDefinition } from '@/modules/types'
import {
  geologyCheckpoints,
  geologyNaturalLandscapesVideoStartedCheckpoint,
  geologyOilBarrelModelViewedCheckpoint,
  geologyQuizCompletedCheckpoint,
} from './checkpoints'
import { geologyVideos } from '../data/videos'
import { oilBarrelModelAsset } from '../data/models'
import { geologyLandscapeJournalImage } from '../data/images'
import { geologyQuizQuestions } from '../data/quiz'

export const geologyJournalEntries = {
  // Completes when the learner opens the oil-barrel model.
  [geologyOilBarrelModelViewedCheckpoint]: {
    media: [oilBarrelModelAsset],
  },
  // Completes when the natural-landscapes video begins; its journal image is included here.
  [geologyNaturalLandscapesVideoStartedCheckpoint]: {
    media: [geologyVideos[0], geologyLandscapeJournalImage],
  },
  // Unlocks when the quiz starts and completes only after a perfect score.
  [geologyQuizCompletedCheckpoint]: {
    media: [geologyLandscapeJournalImage],
    requiredSteps: geologyQuizQuestions.map(({ id }) => id),
    stepProgressType: 'quiz',
  },
} satisfies Record<(typeof geologyCheckpoints)[number], JournalEntryDefinition>
