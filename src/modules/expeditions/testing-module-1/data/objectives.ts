/**
  File: objectives.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define the testing module's ordered objective flow across both study areas and destinations.

  Usage:
  - Registered by the testing module definition; wording lives in module.testing.json.

  Notes:
  - Lundbreck demonstrates hotspots and layers; Alberta demonstrates flight objectives.
  - Activity, fieldwork, and quiz groups remain destination-specific.
 */

// Application code
import type { ModuleObjectives } from '@/objectives/types'
import {
  activityCompletedCheckpoint,
  fieldNoteOpenedCheckpoint,
  fieldworkTwoVisitedCheckpoint,
  fieldworkVisitedCheckpoint,
  flightPoiNorthVisitedCheckpoint,
  flightPoiSouthVisitedCheckpoint,
  hotspotByronCreekCheckpoint,
  hotspotFieldNoteCheckpoint,
  hotspotHiddenFallsCheckpoint,
  hotspotOilBarrelCheckpoint,
  hotspotStarCreekCheckpoint,
  mapPoiVisitedCheckpoint,
  sampleLayerInspectedCheckpoint,
  sampleLayerShownCheckpoint,
} from '../journal/checkpoints'
import { advancedQuiz, basicsQuiz } from './quizzes'

const lundbreckHotspotCheckpoints = [
  hotspotByronCreekCheckpoint,
  hotspotStarCreekCheckpoint,
  hotspotHiddenFallsCheckpoint,
  hotspotFieldNoteCheckpoint,
  hotspotOilBarrelCheckpoint,
]

export const testingObjectives: ModuleObjectives = {
  order: 'sequential',
  items: [
    {
      id: 'explore-lundbreck',
      titleKey: 'objectives.exploreLundbreck.title',
      descriptionKey: 'objectives.exploreLundbreck.description',
      childOrder: 'any',
      destination: { type: 'explore', studyAreaId: 'lundbreck' },
      children: [
        {
          id: 'visit-poi',
          titleKey: 'objectives.visitPoi.title',
          condition: {
            type: 'checkpoint',
            checkpointId: mapPoiVisitedCheckpoint,
          },
          mapTarget: {
            type: 'poi',
            poiId: 'testingPoi',
            studyAreaId: 'lundbreck',
          },
        },
        {
          id: 'use-map-layers',
          titleKey: 'objectives.useMapLayers.title',
          childOrder: 'sequential',
          controlHint: 'layers',
          children: [
            {
              id: 'show-sample-layer',
              titleKey: 'objectives.showSampleLayer.title',
              condition: {
                type: 'checkpoint',
                checkpointId: sampleLayerShownCheckpoint,
              },
            },
            {
              id: 'inspect-sample-layer',
              titleKey: 'objectives.inspectSampleLayer.title',
              condition: {
                type: 'checkpoint',
                checkpointId: sampleLayerInspectedCheckpoint,
              },
            },
          ],
        },
        {
          id: 'discover-hotspots',
          titleKey: 'objectives.discoverHotspots.title',
          condition: {
            type: 'checkpoints',
            checkpointIds: lundbreckHotspotCheckpoints,
          },
        },
      ],
    },
    {
      id: 'fly-alberta',
      titleKey: 'objectives.flyAlberta.title',
      descriptionKey: 'objectives.flyAlberta.description',
      childOrder: 'any',
      destination: { type: 'explore', studyAreaId: 'alberta' },
      children: [
        {
          id: 'visit-flight-north',
          titleKey: 'objectives.visitFlightNorth.title',
          condition: {
            type: 'checkpoint',
            checkpointId: flightPoiNorthVisitedCheckpoint,
          },
          mapTarget: {
            type: 'poi',
            poiId: 'testingFlightPoiNorth',
            studyAreaId: 'alberta',
          },
        },
        {
          id: 'visit-flight-south',
          titleKey: 'objectives.visitFlightSouth.title',
          condition: {
            type: 'checkpoint',
            checkpointId: flightPoiSouthVisitedCheckpoint,
          },
          mapTarget: {
            type: 'poi',
            poiId: 'testingFlightPoiSouth',
            studyAreaId: 'alberta',
          },
        },
      ],
    },
    {
      id: 'complete-activity',
      titleKey: 'objectives.completeActivity.title',
      descriptionKey: 'objectives.completeActivity.description',
      childOrder: 'any',
      destination: { type: 'activity' },
      children: [
        {
          id: 'listen',
          titleKey: 'objectives.listen.title',
          condition: { type: 'entry', entryId: 'listening' },
        },
        {
          id: 'read-note',
          titleKey: 'objectives.readNote.title',
          condition: {
            type: 'checkpoint',
            checkpointId: fieldNoteOpenedCheckpoint,
          },
        },
        {
          id: 'view-family',
          titleKey: 'objectives.viewFamily.title',
          condition: { type: 'entry', entryId: 'fox-family' },
        },
        {
          id: 'search-den',
          titleKey: 'objectives.searchDen.title',
          condition: { type: 'entry', entryId: 'den-search' },
        },
        {
          id: 'inspect-barrel',
          titleKey: 'objectives.inspectBarrel.title',
          condition: { type: 'entry', entryId: 'oil-barrel' },
        },
        {
          id: 'watch-video',
          titleKey: 'objectives.watchVideo.title',
          condition: { type: 'entry', entryId: 'video' },
          required: false,
        },
        {
          id: 'finish-activity',
          titleKey: 'objectives.finishActivity.title',
          condition: {
            type: 'checkpoint',
            checkpointId: activityCompletedCheckpoint,
          },
        },
      ],
    },
    {
      id: 'visit-fieldwork',
      titleKey: 'objectives.visitFieldwork.title',
      descriptionKey: 'objectives.visitFieldwork.description',
      childOrder: 'any',
      children: [
        {
          id: 'visit-first-fieldwork',
          titleKey: 'objectives.visitFirstFieldwork.title',
          condition: {
            type: 'checkpoint',
            checkpointId: fieldworkVisitedCheckpoint,
          },
          destination: { type: 'fieldwork', fieldworkId: 'stub' },
        },
        {
          id: 'visit-second-fieldwork',
          titleKey: 'objectives.visitSecondFieldwork.title',
          condition: {
            type: 'checkpoint',
            checkpointId: fieldworkTwoVisitedCheckpoint,
          },
          destination: { type: 'fieldwork', fieldworkId: 'stub-two' },
        },
      ],
    },
    {
      id: 'quizzes',
      titleKey: 'objectives.quizzes.title',
      childOrder: 'any',
      children: [
        {
          id: 'pass-basics',
          titleKey: 'objectives.passBasics.title',
          condition: { type: 'quiz', quizId: basicsQuiz.id },
          destination: { type: 'quiz', quizId: basicsQuiz.id },
        },
        {
          id: 'pass-advanced',
          titleKey: 'objectives.passAdvanced.title',
          condition: { type: 'quiz', quizId: advancedQuiz.id },
          destination: { type: 'quiz', quizId: advancedQuiz.id },
          required: false,
        },
      ],
    },
  ],
}
