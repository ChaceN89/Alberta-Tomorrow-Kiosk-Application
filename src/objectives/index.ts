/**
  File: index.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Export the objective engine and shared objective types.

  Usage:
  - Import objective evaluation and hooks from this public entry point.

  Notes:
  - Objective display components live beside their consumers.
 */

export {
  evaluateModuleObjectives,
  type CurrentObjective,
  type ModuleObjectiveState,
  type ObjectiveEvaluation,
} from './evaluateObjectives'
export type {
  ModuleObjectives,
  ObjectiveCondition,
  ObjectiveControlHint,
  ObjectiveDefinition,
  ObjectiveMapTarget,
} from './types'
export type { ObjectiveGuide } from './resolveObjectiveGuide'
export { useModuleObjectives } from './useModuleObjectives'
export { useModuleObjectiveGuide } from './useModuleObjectiveGuide'
