/**
  File: types.ts | Author: Chace Nielson
  Date Created: Nov 5, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define the shared data shape used to render a translated journal entry.

  Usage:
  - Imported by the journal entry list and its row components.

  Notes:
  - Entries map to checkpoints; required discoveries can gate their completion.
 */

// Application code
import type {
  JournalDiscoveryDefinition,
  JournalEntryDefinition,
  MediaAssetDefinition,
} from '@/modules/types'

export type JournalEntryStep = {
  id: string // Required checkpoint this step describes.
  title: string
  summary: string
}

// Copy for one entry as written in a module's journal.entries locale list.
export type LocalizedJournalEntry = {
  id: string // Entry id; matches a key in the module's journalEntries.
  title: string
  summary: string
  section?: string
  imageAlt?: string
  steps?: readonly JournalEntryStep[]
}

export type JournalEntry = {
  id: string
  title: string
  summary: string
  section?: string
  imageAlt?: string
  media: readonly MediaAssetDefinition[]
  discoveries: readonly JournalDiscoveryDefinition[] // Every hotspot checkpoint in the entry's media.
  requiredDiscoveries: readonly string[] // Required checkpoints that come from hotspots.
  requiredSteps: readonly string[] // Required checkpoints that are not hotspots.
  stepProgressType?: JournalEntryDefinition['stepProgressType']
  steps: readonly JournalEntryStep[]
  tool?: JournalEntryDefinition['tool']
}
