/**
  File: checkpoints.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Name every checkpoint the testing module accepts, required and optional.

  Usage:
  - Journal entries, objectives, quizzes, and media definitions import these ids.

  Notes:
  - Checkpoints are atomic findings; journal entries decide which ones they require.
  - The hotspot checkpoints are optional discoveries unless an entry requires them.
 */

// Application code
import type { ModuleCheckpointAction } from '@/modules/types'

// Reached by selecting the point of interest on the module map.
export const mapPoiVisitedCheckpoint = 'map-poi-visited'

// Reached by selecting the two points of the Alberta-wide study area.
export const flightPoiNorthVisitedCheckpoint = 'flight-poi-north-visited'
export const flightPoiSouthVisitedCheckpoint = 'flight-poi-south-visited'

// Listening: one entry requires all four.
export const songStartedCheckpoint = 'song-started'
export const songFinishedCheckpoint = 'song-finished'
export const narrationFinishedCheckpoint = 'narration-finished'
export const redFoxSoundStartedCheckpoint = 'red-fox-sound-started'

// One-to-one: opening the media reaches the checkpoint.
export const fieldNoteOpenedCheckpoint = 'field-note-opened'
export const foxFamilyViewedCheckpoint = 'fox-family-viewed'
export const oilBarrelViewedCheckpoint = 'oil-barrel-viewed'
export const videoFinishedCheckpoint = 'video-finished'

// Optional discoveries attached to the fox family image hotspots.
export const foxFamilyCubOneCheckpoint = 'fox-family-cub-one'
export const foxFamilyCubTwoCheckpoint = 'fox-family-cub-two'

// Reached by finding the map hotspots in the Lundbreck study area.
export const hotspotByronCreekCheckpoint = 'hotspot-byron-creek'
export const hotspotStarCreekCheckpoint = 'hotspot-star-creek'
export const hotspotHiddenFallsCheckpoint = 'hotspot-hidden-falls'
export const hotspotFieldNoteCheckpoint = 'hotspot-field-note'
export const hotspotOilBarrelCheckpoint = 'hotspot-oil-barrel'

// Reached by showing and inspecting the testing study area's sample layer.
export const sampleLayerShownCheckpoint = 'sample-layer-shown'
export const sampleLayerInspectedCheckpoint = 'sample-layer-inspected'

// Required discoveries in the flashlight search of the fox den.
export const denDenCheckpoint = 'fox-den-flashlight-den'
export const denFoodChamberCheckpoint = 'fox-den-flashlight-food-chamber'
export const denEntranceOneCheckpoint = 'fox-den-flashlight-entrance-1'
export const denEntranceTwoCheckpoint = 'fox-den-flashlight-entrance-2'

// Reached by the testing activity page, fieldwork stub, and quizzes.
export const activityCompletedCheckpoint = 'activity-completed'
export const fieldworkVisitedCheckpoint = 'fieldwork-visited'
export const fieldworkTwoVisitedCheckpoint = 'fieldwork-two-visited'
export const basicsQuizPassedCheckpoint = 'basics-quiz-passed'
export const advancedQuizPassedCheckpoint = 'advanced-quiz-passed'

export const testingCheckpointActions = {
  [mapPoiVisitedCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.visitTestingPoint',
  },
  [hotspotByronCreekCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.inspectByronCreek',
  },
  [hotspotStarCreekCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.inspectStarCreek',
  },
  [hotspotHiddenFallsCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.findHiddenFalls',
  },
  [hotspotFieldNoteCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.openFieldNoteHotspot',
  },
  [hotspotOilBarrelCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.inspectOilBarrelHotspot',
  },
  [sampleLayerShownCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.showSampleLayer',
  },
  [sampleLayerInspectedCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.inspectSampleLayer',
  },
  [flightPoiNorthVisitedCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.visitNorthernFlightPoint',
  },
  [flightPoiSouthVisitedCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.visitSouthernFlightPoint',
  },
  [activityCompletedCheckpoint]: {
    section: 'activity',
    instructionKey: 'checkpointActions.completeActivity',
  },
  [fieldworkVisitedCheckpoint]: {
    section: 'fieldwork',
    instructionKey: 'checkpointActions.completeFirstFieldwork',
  },
  [fieldworkTwoVisitedCheckpoint]: {
    section: 'fieldwork',
    instructionKey: 'checkpointActions.completeSecondFieldwork',
  },
} satisfies Readonly<Record<string, ModuleCheckpointAction>>

export const listeningCheckpoints = [
  songStartedCheckpoint,
  songFinishedCheckpoint,
  narrationFinishedCheckpoint,
  redFoxSoundStartedCheckpoint,
] as const

export const denSearchCheckpoints = [
  denDenCheckpoint,
  denFoodChamberCheckpoint,
  denEntranceOneCheckpoint,
  denEntranceTwoCheckpoint,
] as const

export const testingMapRequiredCheckpoints = [
  mapPoiVisitedCheckpoint,
  hotspotByronCreekCheckpoint,
  hotspotStarCreekCheckpoint,
  hotspotHiddenFallsCheckpoint,
  hotspotFieldNoteCheckpoint,
  hotspotOilBarrelCheckpoint,
  sampleLayerShownCheckpoint,
  sampleLayerInspectedCheckpoint,
  flightPoiNorthVisitedCheckpoint,
  flightPoiSouthVisitedCheckpoint,
] as const

// Everything the sampler activity page can reach; together they make up its progress.
export const testingActivityCheckpoints = [
  ...listeningCheckpoints,
  fieldNoteOpenedCheckpoint,
  foxFamilyViewedCheckpoint,
  ...denSearchCheckpoints,
  oilBarrelViewedCheckpoint,
  videoFinishedCheckpoint,
  activityCompletedCheckpoint,
] as const

export const testingCheckpoints = [
  mapPoiVisitedCheckpoint,
  flightPoiNorthVisitedCheckpoint,
  flightPoiSouthVisitedCheckpoint,
  hotspotByronCreekCheckpoint,
  hotspotStarCreekCheckpoint,
  hotspotHiddenFallsCheckpoint,
  hotspotFieldNoteCheckpoint,
  hotspotOilBarrelCheckpoint,
  sampleLayerShownCheckpoint,
  sampleLayerInspectedCheckpoint,
  ...listeningCheckpoints,
  fieldNoteOpenedCheckpoint,
  foxFamilyViewedCheckpoint,
  foxFamilyCubOneCheckpoint,
  foxFamilyCubTwoCheckpoint,
  ...denSearchCheckpoints,
  oilBarrelViewedCheckpoint,
  videoFinishedCheckpoint,
  activityCompletedCheckpoint,
  fieldworkVisitedCheckpoint,
  fieldworkTwoVisitedCheckpoint,
  basicsQuizPassedCheckpoint,
  advancedQuizPassedCheckpoint,
] as const
