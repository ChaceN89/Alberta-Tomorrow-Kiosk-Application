/**
  File: entries.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure the ordered testing module's journal entries in the order the learner meets them.

  Usage:
  - Registered by the ordered testing module definition; entry copy stays in the locale files.

  Notes:
  - Fieldwork and quiz entries have no media; their checkpoints are reached elsewhere.
 */

// Application code
import type { JournalEntryDefinition } from '@/modules/types'
import { foxFieldMessage } from '../../testing-module-1/data/messages'
import { orderedFoxFamilyImage } from '../data/images'
import {
  fieldNoteOpenedCheckpoint,
  fieldworkVisitedCheckpoint,
  finalQuizPassedCheckpoint,
  foxFamilyViewedCheckpoint,
  gateQuizPassedCheckpoint,
} from './checkpoints'

export const orderedJournalEntries = {
  // Opening the message completes the entry.
  'field-note': {
    media: [
      {
        ...foxFieldMessage,
        checkpoints: { onOpen: fieldNoteOpenedCheckpoint },
      },
    ],
    requiredCheckpoints: [fieldNoteOpenedCheckpoint],
  },
  // Opening the image completes the entry; the hotspots are optional discoveries.
  'fox-family': {
    media: [
      {
        ...orderedFoxFamilyImage,
        checkpoints: { onOpen: foxFamilyViewedCheckpoint },
      },
    ],
    requiredCheckpoints: [foxFamilyViewedCheckpoint],
  },
  'gate-quiz': {
    media: [],
    requiredCheckpoints: [gateQuizPassedCheckpoint],
  },
  // Reached from the fieldwork session once the gate quiz is passed.
  fieldwork: {
    media: [],
    requiredCheckpoints: [fieldworkVisitedCheckpoint],
  },
  'final-quiz': {
    media: [],
    requiredCheckpoints: [finalQuizPassedCheckpoint],
  },
} satisfies Record<string, JournalEntryDefinition>
