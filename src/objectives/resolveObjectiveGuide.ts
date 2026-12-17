/**
  File: resolveObjectiveGuide.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Resolve a current objective into localized map, destination, and instruction guidance.

  Usage:
  - The map guidance card calls useModuleObjectiveGuide through the hook below.

  Notes:
  - Missing map targets are configuration errors and are reported immediately.
 */

// Application code
import type { ModuleDestination } from '@/modules/destination'
import type { LearningModule } from '@/modules/types'
import type { CurrentObjective } from './evaluateObjectives'
import type { ObjectiveControlHint } from './types'

export type ObjectiveGuide = {
  id: string
  title: string
  description?: string
  parentTitle?: string
  destination?: ModuleDestination
  isDestinationActive?: boolean
  studyArea?: {
    id: string
    title: string
  }
  controlHint?: ObjectiveControlHint
  mapTarget?: {
    id: string
    title: string
    coordinates: [number, number]
    studyAreaId?: string
    studyAreaTitle?: string
  }
}

type Translate = (key: string) => string

function resolveMapTarget(
  module: LearningModule,
  current: CurrentObjective,
  translate: Translate,
): ObjectiveGuide['mapTarget'] {
  const target = current.mapTarget
  if (!target || !module.map) return undefined

  const content =
    target.type === 'poi'
      ? module.map.pois.find((poi) => poi.id === target.poiId)
      : module.map.studyAreas
          .flatMap((area) => area.hotspots ?? [])
          .find((hotspot) => hotspot.id === target.hotspotId)

  if (!content) {
    throw new Error(
      `Objective "${current.objective.id}" references a missing ${target.type} target.`,
    )
  }

  const studyArea = target.studyAreaId
    ? module.map.studyAreas.find((area) => area.id === target.studyAreaId)
    : module.map.studyAreas.find((area) =>
        target.type === 'poi'
          ? !area.poiIds || area.poiIds.includes(target.poiId)
          : area.hotspots?.some((hotspot) => hotspot.id === target.hotspotId),
      )

  return {
    id: content.id,
    title: translate(content.titleKey),
    coordinates: content.coordinates,
    studyAreaId: studyArea?.id,
    studyAreaTitle: studyArea ? translate(studyArea.titleKey) : undefined,
  }
}

export function resolveObjectiveGuide(
  module: LearningModule,
  current: CurrentObjective | null,
  translate: Translate,
  activeDestination?: ModuleDestination,
): ObjectiveGuide | null {
  if (!current) return null

  const descriptionDefinition = [...current.path]
    .reverse()
    .find((entry) => entry.descriptionKey)
  const mapTarget = resolveMapTarget(module, current, translate)
  const destinationAreaId =
    current.destination?.type === 'explore'
      ? current.destination.studyAreaId
      : undefined
  const studyAreaId = destinationAreaId ?? mapTarget?.studyAreaId
  const studyArea = studyAreaId
    ? module.map?.studyAreas.find((area) => area.id === studyAreaId)
    : undefined
  const explicitControlHint = [...current.path]
    .reverse()
    .find((entry) => entry.controlHint)?.controlHint
  const controlHint =
    explicitControlHint ??
    (current.destination?.type !== undefined &&
    current.destination.type !== 'explore'
      ? 'expedition'
      : undefined)

  return {
    id: current.objective.id,
    title: translate(current.objective.titleKey),
    description: descriptionDefinition?.descriptionKey
      ? translate(descriptionDefinition.descriptionKey)
      : undefined,
    parentTitle: current.parent
      ? translate(current.parent.titleKey)
      : undefined,
    destination: current.destination,
    isDestinationActive:
      activeDestination !== undefined &&
      destinationsMatch(current.destination, activeDestination),
    studyArea: studyAreaId
      ? {
          id: studyAreaId,
          title: studyArea ? translate(studyArea.titleKey) : studyAreaId,
        }
      : undefined,
    controlHint,
    mapTarget,
  }
}

function destinationsMatch(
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
    return (
      first.studyAreaId === undefined ||
      first.studyAreaId === second.studyAreaId
    )
  }
  return true
}
