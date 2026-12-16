/**
  File: journalEntryRequirements.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Check whether every configured journal-entry requirement has been recorded.

  Usage:
  - Shared by checkpoint completion and progress actions.

  Notes:
  - Empty requirement lists are satisfied.
 */

// Application code
import type { JournalEntryDefinition } from '@/modules/types'
import type { ExpeditionRecord } from '../types'

export function areJournalEntryRequirementsMet(
  entry: JournalEntryDefinition,
  record: ExpeditionRecord | undefined,
): boolean {
  const requiredStepsMet = (entry.requiredSteps ?? []).every((stepId) =>
    Boolean(record?.journalEntrySteps[stepId]),
  )
  const requiredDiscoveriesMet = (entry.requiredDiscoveries ?? []).every(
    (discoveryId) => Boolean(record?.journalDiscoveries[discoveryId]),
  )

  return requiredStepsMet && requiredDiscoveriesMet
}
