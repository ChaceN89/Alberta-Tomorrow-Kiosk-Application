/**
  File: evaluateObjectives.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Derive objective completion and the next suggested objective from saved progress.

  Usage:
  - The objective hook and developer tools evaluate module-owned objective definitions here.

  Notes:
  - Objective state is not persisted; it is derived from checkpoints and journal entries.
  - Optional items do not block their parent and sequential groups skip completed items.
 */

// Application code
import { isEntryDefinitionComplete } from '@/save-data/expedition-progress/actions/entryRequirements'
import type { ExpeditionRecord } from '@/save-data/expedition-progress/types'
import type { LearningModule } from '@/modules/types'
import type { ModuleDestination } from '@/modules/destination'
import type {
  ModuleObjectives,
  ObjectiveDefinition,
  ObjectiveMapTarget,
} from './types'

export type ObjectiveEvaluation = {
  definition: ObjectiveDefinition
  isComplete: boolean
  isRequired: boolean
  isAvailable: boolean
  children: readonly ObjectiveEvaluation[]
}

export type CurrentObjective = {
  path: readonly ObjectiveDefinition[]
  objective: ObjectiveDefinition
  parent?: ObjectiveDefinition
  destination: ObjectiveDefinition['destination']
  mapTarget?: ObjectiveMapTarget
  completed: number
  total: number
}

export type ModuleObjectiveState = {
  items: readonly ObjectiveEvaluation[]
  current: CurrentObjective | null
  completed: number
  total: number
}

const isRequired = (objective: ObjectiveDefinition) =>
  objective.required !== false

function isConditionComplete(
  module: LearningModule,
  record: ExpeditionRecord | undefined,
  objective: ObjectiveDefinition,
) {
  const condition = objective.condition
  if (!condition) return false

  if (condition.type === 'checkpoint') {
    return Boolean(record?.checkpoints[condition.checkpointId])
  }

  if (condition.type === 'checkpoints') {
    return condition.checkpointIds.every((id) =>
      Boolean(record?.checkpoints[id]),
    )
  }

  if (condition.type === 'entry') {
    const entry = module.journalEntries[condition.entryId]
    return entry ? isEntryDefinitionComplete(entry, record) : false
  }

  const quiz = module.quizzes?.find((entry) => entry.id === condition.quizId)
  return quiz ? Boolean(record?.checkpoints[quiz.passCheckpointId]) : false
}

function evaluateItem(
  module: LearningModule,
  record: ExpeditionRecord | undefined,
  definition: ObjectiveDefinition,
  isEarlierRequiredIncomplete: boolean,
): ObjectiveEvaluation {
  const order = definition.childOrder ?? 'any'
  let hasEarlierIncomplete = false
  const children = (definition.children ?? []).map((child) => {
    const evaluation = evaluateItem(
      module,
      record,
      child,
      isEarlierRequiredIncomplete ||
        (order === 'sequential' && hasEarlierIncomplete),
    )
    if (isRequired(child) && !evaluation.isComplete) hasEarlierIncomplete = true
    return evaluation
  })
  const requiredChildren = children.filter((child) => child.isRequired)
  const isComplete =
    children.length > 0
      ? requiredChildren.every((child) => child.isComplete)
      : isConditionComplete(module, record, definition)

  return {
    definition,
    isComplete,
    isRequired: isRequired(definition),
    isAvailable: !isEarlierRequiredIncomplete,
    children,
  }
}

function evaluateItems(
  module: LearningModule,
  record: ExpeditionRecord | undefined,
  objectives: ModuleObjectives,
) {
  let hasEarlierIncomplete = false

  return objectives.items.map((definition) => {
    const evaluation = evaluateItem(
      module,
      record,
      definition,
      objectives.order === 'sequential' && hasEarlierIncomplete,
    )
    if (evaluation.isRequired && !evaluation.isComplete) {
      hasEarlierIncomplete = true
    }
    return evaluation
  })
}

function findCurrent(
  evaluations: readonly ObjectiveEvaluation[],
  ancestors: readonly ObjectiveDefinition[] = [],
  destination?: ModuleDestination,
): CurrentObjective | null {
  for (const evaluation of evaluations) {
    if (
      evaluation.isComplete ||
      !evaluation.isRequired ||
      (!evaluation.isAvailable && !destination)
    ) {
      continue
    }

    const path = [...ancestors, evaluation.definition]
    const child = findCurrent(evaluation.children, path, destination)
    if (child) return child

    const inheritedDestination = [...path]
      .reverse()
      .find((entry) => entry.destination !== undefined)?.destination
    const inheritedMapTarget = [...path]
      .reverse()
      .find((entry) => entry.mapTarget !== undefined)?.mapTarget
    const children = evaluation.children
    const requiredChildren = children.filter((entry) => entry.isRequired)
    const currentParent = path.at(-2)
    const currentDestination = inheritedDestination
    if (destination && !isSameDestination(currentDestination, destination)) {
      continue
    }

    return {
      path,
      objective: evaluation.definition,
      parent: currentParent,
      destination: inheritedDestination,
      mapTarget: inheritedMapTarget,
      completed: requiredChildren.filter((entry) => entry.isComplete).length,
      total: requiredChildren.length,
    }
  }

  return null
}

function isSameDestination(
  first: ModuleDestination | undefined,
  second: ModuleDestination,
) {
  if (!first || first.type !== second.type) return false
  if (first.type === 'quiz' && second.type === 'quiz') {
    return first.quizId === second.quizId
  }
  if (first.type === 'fieldwork' && second.type === 'fieldwork') {
    return first.fieldworkId === second.fieldworkId
  }
  if (first.type === 'explore' && second.type === 'explore') {
    return first.studyAreaId === second.studyAreaId
  }
  return true
}

export function evaluateModuleObjectives(
  module: LearningModule,
  record: ExpeditionRecord | undefined,
  destination?: ModuleDestination,
): ModuleObjectiveState {
  if (!module.objectives) {
    return { items: [], current: null, completed: 0, total: 0 }
  }

  const items = evaluateItems(module, record, module.objectives)
  const requiredItems = items.filter((item) => item.isRequired)

  return {
    items,
    current: findCurrent(items, [], destination) ?? findCurrent(items),
    completed: requiredItems.filter((item) => item.isComplete).length,
    total: requiredItems.length,
  }
}
