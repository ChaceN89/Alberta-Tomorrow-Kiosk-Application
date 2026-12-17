/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the objective data a module supplies to guide learners through an expedition.

  Usage:
  - Modules list objectives; the objective engine evaluates them against saved progress.

  Notes:
  - Objectives only guide; they never block checkpoints or journal entries.
  - A parent objective is done when its required children are done.
  - Title and description keys resolve in the module's own translation namespace.
 */

// Application code
import type { ModuleDestination } from '@/modules/destination'

// What must be true for a leaf objective to count as done.
export type ObjectiveCondition =
  | { type: 'checkpoint'; checkpointId: string }
  | { type: 'checkpoints'; checkpointIds: readonly string[] }
  | { type: 'entry'; entryId: string }
  | { type: 'quiz'; quizId: string } // The quiz has been passed.

export type ObjectiveMapTarget =
  | { type: 'poi'; poiId: string; studyAreaId?: string }
  | { type: 'hotspot'; hotspotId: string; studyAreaId?: string }

export type ObjectiveControlHint = 'layers' | 'studyAreas' | 'expedition'

export type ObjectiveDefinition = {
  id: string
  titleKey: string
  descriptionKey?: string
  condition?: ObjectiveCondition // Leaf objectives only.
  children?: readonly ObjectiveDefinition[] // Sub-objectives; the parent has no condition of its own.
  childOrder?: 'sequential' | 'any' // Whether children suggest one after another or in any order. Defaults to any.
  required?: boolean // Defaults to true; optional objectives never hold a parent back.
  destination?: ModuleDestination // Where the player can go to work on this objective.
  mapTarget?: ObjectiveMapTarget // A geographic target used by the map and flight guidance.
  controlHint?: ObjectiveControlHint // Highlights a map control without acting for the learner.
}

// A module's full objective list, suggested in this order.
export type ModuleObjectives = {
  order: 'sequential' | 'any'
  items: readonly ObjectiveDefinition[]
}
