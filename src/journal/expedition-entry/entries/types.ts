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
  id: string
  title: string
  summary: string
}

export type JournalEntry = {
  id: string
  title: string
  summary: string
  section?: string
  imageAlt?: string
  media: readonly MediaAssetDefinition[]
  discoveries: readonly JournalDiscoveryDefinition[]
  requiredDiscoveries: readonly string[]
  requiredSteps: readonly string[]
  stepProgressType?: JournalEntryDefinition['stepProgressType']
  steps: readonly JournalEntryStep[]
  tool?: JournalEntryDefinition['tool']
}
