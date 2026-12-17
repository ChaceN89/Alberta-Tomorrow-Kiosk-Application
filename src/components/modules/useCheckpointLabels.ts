/**
  File: useCheckpointLabels.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Turn checkpoint ids into readable names using the module's journal copy.

  Usage:
  - Locked destinations list the checkpoints a learner still needs by name.

  Notes:
  - A required step's own title wins; otherwise the journal entry that requires it is named.
  - Unknown ids fall back to the id itself so a missing translation is still visible.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type { LearningModule } from '@/modules/types'
import type { LocalizedJournalEntry } from '@/journal/expedition-entry/entries/types'
import type { ObjectiveDefinition } from '@/objectives/types'
import { getLayerTitle } from '@/mapping/layers/getLayerTitle'

function findObjectiveCheckpoint(
  items: readonly ObjectiveDefinition[],
  checkpointId: string,
): ObjectiveDefinition | undefined {
  for (const item of items) {
    if (
      item.condition?.type === 'checkpoint' &&
      item.condition.checkpointId === checkpointId
    ) {
      return item
    }
    if (
      item.condition?.type === 'checkpoints' &&
      item.condition.checkpointIds.includes(checkpointId)
    ) {
      return item
    }
    const child = findObjectiveCheckpoint(item.children ?? [], checkpointId)
    if (child) return child
  }
  return undefined
}

export function useCheckpointLabels(module: LearningModule) {
  const { i18n } = useTranslation()
  const copy = i18n.t('journal.entries', {
    ns: module.translationNamespace,
    returnObjects: true,
    defaultValue: [],
  }) as unknown
  const localized = Array.isArray(copy) ? (copy as LocalizedJournalEntry[]) : []

  return (checkpointId: string): string => {
    for (const entry of localized) {
      const step = entry.steps?.find(
        (candidate) => candidate.id === checkpointId,
      )
      if (step) return step.title
    }

    const areas = module.map?.studyAreas ?? []
    const poi = module.map?.pois.find(
      (entry) =>
        entry.poiSelectedCheckpointId === checkpointId ||
        entry.additionalCompletionCheckpoints?.includes(checkpointId),
    )
    if (poi) {
      return i18n.t(poi.titleKey, {
        ns: poi.titleNamespace ?? module.translationNamespace,
        defaultValue: poi.titleKey,
      })
    }

    const marker = areas
      .flatMap((area) => area.hotspots ?? [])
      .find((entry) => entry.checkpointId === checkpointId)
    if (marker) {
      return i18n.t(marker.titleKey, {
        ns: module.translationNamespace,
        defaultValue: marker.titleKey,
      })
    }

    for (const area of areas) {
      const layer = area.layers?.find(
        (entry) =>
          entry.checkpoints?.onShow === checkpointId ||
          entry.checkpoints?.onInspect === checkpointId,
      )
      if (layer) {
        const title = getLayerTitle(i18n, layer, module.translationNamespace)
        return i18n.t(
          layer.checkpoints?.onShow === checkpointId
            ? 'expedition.showLayer'
            : 'expedition.inspectLayer',
          { ns: 'global', title },
        )
      }
    }

    const entryId = Object.entries(module.journalEntries).find(([, entry]) =>
      entry.requiredCheckpoints.includes(checkpointId),
    )?.[0]
    const objective = findObjectiveCheckpoint(
      module.objectives?.items ?? [],
      checkpointId,
    )

    return (
      localized.find((entry) => entry.id === entryId)?.title ??
      (objective
        ? i18n.t(objective.titleKey, {
            ns: module.translationNamespace,
            defaultValue: objective.titleKey,
          })
        : checkpointId)
    )
  }
}
