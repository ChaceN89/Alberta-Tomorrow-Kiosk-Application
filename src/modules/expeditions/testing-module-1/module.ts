/**
  File: module.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Assemble the testing module's metadata, journal, objectives, quizzes, activity, and fieldwork.

  Usage:
  - Imported by the shared module registry in development builds only.

  Notes:
  - The activity page and fieldwork page remain lazy-loaded.
  - One module that exercises every feature so each can be tested with arbitrary data.
 */

// React
import { lazy } from 'react'

// Application code
import type { ModuleDefinition } from '@/modules/types'
import { testingMapSettings } from './data/map-settings'
import { testingStudyAreas } from './data/study-areas'
import { testingModuleSettings } from './data/moduleSettings'
import { testingObjectives } from './data/objectives'
import { testingQuizzes } from './data/quizzes'
import { testingMapPois } from './data-pois/pois'
import {
  fieldworkTwoVisitedCheckpoint,
  fieldworkVisitedCheckpoint,
  testingActivityCheckpoints,
  testingCheckpointActions,
  testingCheckpoints,
  activityCompletedCheckpoint,
  testingMapRequiredCheckpoints,
} from './journal/checkpoints'
import { testingJournalEntries } from './journal/entries'

const loadActivityPage = () => import('./activity-page/ActivityPage')

export const testingModule: ModuleDefinition = {
  ...testingModuleSettings,
  checkpoints: testingCheckpoints,
  checkpointActions: testingCheckpointActions,
  map: {
    settings: testingMapSettings,
    studyAreas: testingStudyAreas,
    pois: testingMapPois,
    info: { titleKey: 'explore.title', descriptionKey: 'explore.description' },
  },
  activityPage: lazy(loadActivityPage),
  activityInfo: {
    titleKey: 'activity.title',
    descriptionKey: 'activity.description',
    progressCheckpoints: testingActivityCheckpoints,
  },
  requirements: {
    activity: testingMapRequiredCheckpoints,
  },
  loadActivityPage,
  journalEntries: testingJournalEntries,
  objectives: testingObjectives,
  quizzes: testingQuizzes,
  fieldwork: [
    {
      id: 'stub',
      titleKey: 'fieldwork.stub.title',
      descriptionKey: 'fieldwork.stub.description',
      requiresCheckpoints: [activityCompletedCheckpoint],
      completionCheckpointId: fieldworkVisitedCheckpoint,
      page: lazy(() => import('./fieldwork/FieldworkStub')),
    },
    {
      id: 'stub-two',
      titleKey: 'fieldwork.stub-two.title',
      descriptionKey: 'fieldwork.stub-two.description',
      requiresCheckpoints: [activityCompletedCheckpoint],
      completionCheckpointId: fieldworkTwoVisitedCheckpoint,
      page: lazy(() => import('./fieldwork/FieldworkStubTwo')),
    },
  ],
}
