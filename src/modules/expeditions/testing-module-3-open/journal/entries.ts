/**
  File: entries.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Track the two map discoveries and the quiz in the module journal.

  Usage:
  - Registered by the open-flow testing module.

  Notes:
  - Entries contain no media because hints are quiz-owned.
 */
import type { JournalEntryDefinition } from '@/modules/types'
import { openActivityVideo } from '../data/videos'
import {
  openPoiOneVisitedCheckpoint,
  openPoiTwoVisitedCheckpoint,
  openQuizPassedCheckpoint,
  openVideoWatchedCheckpoint,
} from './checkpoints'

export const openJournalEntries = {
  'poi-one': {
    media: [],
    requiredCheckpoints: [openPoiOneVisitedCheckpoint],
  },
  'poi-two': {
    media: [],
    requiredCheckpoints: [openPoiTwoVisitedCheckpoint],
  },
  quiz: {
    media: [],
    requiredCheckpoints: [openQuizPassedCheckpoint],
  },
  activity: {
    media: [openActivityVideo],
    requiredCheckpoints: [openVideoWatchedCheckpoint],
  },
} satisfies Record<string, JournalEntryDefinition>
