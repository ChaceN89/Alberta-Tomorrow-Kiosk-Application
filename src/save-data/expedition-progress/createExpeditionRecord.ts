/**
  File: createExpeditionRecord.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Build a saved expedition record, defaulting every map to empty.

  Usage:
  - Progress actions and developer tools call this instead of repeating the record shape.

  Notes:
  - Pass an existing record's maps to extend it without mutating the original.
 */

// Application code
import type { ExpeditionRecord } from './types'

export function createExpeditionRecord(
  startedAt: string,
  overrides: Partial<Omit<ExpeditionRecord, 'startedAt'>> = {},
): ExpeditionRecord {
  return {
    startedAt,
    checkpoints: {},
    unlockedEntries: {},
    ...overrides,
  }
}
