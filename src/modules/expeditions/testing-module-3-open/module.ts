/**
  File: module.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Assemble Testing Module 3 with open map and quiz destinations.

  Usage:
  - Imported by the module registry in development builds.

  Notes:
  - No destination requirements; learners can start on the map or quiz.
 */
import { CompassModuleIcon } from '@/components/icons/module-icons'
import type { ModuleDefinition } from '@/modules/types'
import journalImage from '@/assets/devAssets/images/fox-tracks.png'
import { openCheckpoints } from './journal/checkpoints'
import { openJournalEntries } from './journal/entries'
import { openMapPois } from './data-pois/pois'
import { openMapSettings } from './data/map-settings'
import { openStudyAreas } from './data/study-areas'
import { openObjectives } from './data/objectives'
import { openQuizzes } from './data/quizzes'
import { openVideoWatchedCheckpoint } from './journal/checkpoints'
import { lazy } from 'react'

export const openTestingModule: ModuleDefinition = {
  icon: CompassModuleIcon,
  translationNamespace: 'testingThree',
  titleKey: 'title',
  descriptionKey: 'description',
  estimatedMinutes: 4,
  journalImage,
  checkpoints: openCheckpoints,
  map: {
    settings: openMapSettings,
    studyAreas: openStudyAreas,
    pois: openMapPois,
    info: {
      titleKey: 'explore.title',
      descriptionKey: 'explore.description',
    },
  },
  journalEntries: openJournalEntries,
  activityPage: lazy(() => import('./activity-page/ActivityPage')),
  activityInfo: {
    titleKey: 'activity.title',
    descriptionKey: 'activity.description',
    progressCheckpoints: [openVideoWatchedCheckpoint],
  },
  objectives: openObjectives,
  quizzes: openQuizzes,
}
