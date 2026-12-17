/**
  File: module.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Assemble the ordered testing module: an open activity, then a gate quiz, fieldwork, and a final quiz.

  Usage:
  - Imported by the shared module registry in development builds only.

  Notes:
  - The activity has no requirements, so a learner can always start; each later part needs the one before it.
  - The activity page and fieldwork page remain lazy-loaded.
 */

// React
import { lazy } from 'react'

// Application code
import type { ModuleDefinition } from '@/modules/types'
import { orderedModuleSettings } from './data/moduleSettings'
import { orderedObjectives } from './data/objectives'
import { orderedQuizzes } from './data/quizzes'
import {
  fieldNoteOpenedCheckpoint,
  fieldworkVisitedCheckpoint,
  foxFamilyViewedCheckpoint,
  gateQuizPassedCheckpoint,
  orderedCheckpoints,
} from './journal/checkpoints'
import { orderedMapSettings } from './data/map-settings'
import { orderedStudyAreas } from './data/study-areas'
import { orderedMapPois } from './data-pois/pois'
import { orderedJournalEntries } from './journal/entries'

const loadActivityPage = () => import('./activity-page/ActivityPage')

export const orderedTestingModule: ModuleDefinition = {
  ...orderedModuleSettings,
  checkpoints: orderedCheckpoints,
  map: {
    settings: orderedMapSettings,
    studyAreas: orderedStudyAreas,
    pois: orderedMapPois,
    info: { titleKey: 'explore.title', descriptionKey: 'explore.description' },
  },
  activityPage: lazy(loadActivityPage),
  activityInfo: {
    titleKey: 'activity.title',
    descriptionKey: 'activity.description',
    progressCheckpoints: [fieldNoteOpenedCheckpoint, foxFamilyViewedCheckpoint],
  },
  loadActivityPage,
  journalEntries: orderedJournalEntries,
  objectives: orderedObjectives,
  quizzes: orderedQuizzes,
  fieldwork: [
    {
      id: 'stub',
      titleKey: 'fieldwork.stub.title',
      descriptionKey: 'fieldwork.stub.description',
      requiresCheckpoints: [gateQuizPassedCheckpoint],
      completionCheckpointId: fieldworkVisitedCheckpoint,
      page: lazy(() => import('./fieldwork/FieldworkStub')),
    },
  ],
}
