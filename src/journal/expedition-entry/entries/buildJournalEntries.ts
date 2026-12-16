/**
  File: buildJournalEntries.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Combine a module's localized journal copy with its entry definitions and validate the pairing.

  Usage:
  - ExpeditionEntry calls this once per render with the module's journal.entries copy.

  Notes:
  - Required checkpoints that come from hotspots are shown as discoveries; the rest are steps.
  - A single required checkpoint with no step copy is a plain one-to-one entry.
  - Configuration mistakes throw so they are caught while building a module.
 */

// Application code
import type { LearningModule } from '@/modules/types'
import { getJournalDiscoveries } from '@/modules/utils/getJournalDiscoveries'
import type { JournalEntry, LocalizedJournalEntry } from './types'

// Build the display entries in the order the module's locale lists them.
export function buildJournalEntries(
  module: LearningModule,
  localizedEntries: readonly LocalizedJournalEntry[],
): JournalEntry[] {
  const seenEntryIds = new Set<string>()

  const entries = localizedEntries.map((localized): JournalEntry => {
    const definition = module.journalEntries[localized.id]
    const where = `Journal entry "${localized.id}" in module "${module.id}"`

    if (!definition) {
      throw new Error(`${where} has no media configuration.`)
    }

    if (seenEntryIds.has(localized.id)) {
      throw new Error(`${where} is listed more than once.`)
    }

    seenEntryIds.add(localized.id)

    const unknownCheckpoints = definition.requiredCheckpoints.filter(
      (id) => !module.checkpoints.includes(id),
    )

    if (unknownCheckpoints.length > 0) {
      throw new Error(
        `${where} requires checkpoints the module does not define: ${unknownCheckpoints.join(', ')}.`,
      )
    }

    const discoveries = getJournalDiscoveries(definition.media)
    const discoveryIds = new Set(discoveries.map((discovery) => discovery.id))
    const requiredDiscoveries = definition.requiredCheckpoints.filter((id) =>
      discoveryIds.has(id),
    )
    const requiredSteps = definition.requiredCheckpoints.filter(
      (id) => !discoveryIds.has(id),
    )
    const steps = localized.steps ?? []
    const stepIds = steps.map((step) => step.id)
    const hasUnknownStep = stepIds.some((id) => !requiredSteps.includes(id))
    const hasDuplicateStep = new Set(stepIds).size !== stepIds.length
    const isQuiz = definition.stepProgressType === 'quiz'
    const hasUncoveredStep =
      requiredSteps.length > 1 &&
      !isQuiz &&
      requiredSteps.some((id) => !stepIds.includes(id))

    if (hasUnknownStep || hasDuplicateStep || hasUncoveredStep) {
      throw new Error(`${where} has mismatched required checkpoint copy.`)
    }

    return {
      ...localized,
      media: definition.media,
      discoveries,
      requiredDiscoveries,
      requiredSteps,
      stepProgressType: definition.stepProgressType,
      steps,
      tool: definition.tool,
    }
  })

  const missingEntries = Object.keys(module.journalEntries).filter(
    (entryId) => !seenEntryIds.has(entryId),
  )

  if (missingEntries.length > 0) {
    throw new Error(
      `Module "${module.id}" is missing journal copy for entries: ${missingEntries.join(', ')}.`,
    )
  }

  return entries
}
