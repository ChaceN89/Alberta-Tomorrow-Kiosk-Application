/**
  File: objectives.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the testing module's objective list: a sequential chain with a free-order group.

  Usage:
  - Registered by the testing module definition; wording lives in module.testing.json under objectives.

  Notes:
  - Covers every condition type, sub-objectives, optional objectives, and destinations.
  - The media tour is free order; the other stages are suggested one after another.
 */

// Application code
import type { ModuleObjectives } from '@/objectives/types'
import { fieldNoteOpenedCheckpoint } from '../journal/checkpoints'
import { advancedQuiz, basicsQuiz } from './quizzes'

export const testingObjectives: ModuleObjectives = {
  order: 'sequential',
  items: [
    {
      id: 'visit-poi',
      titleKey: 'objectives.visitPoi.title',
      descriptionKey: 'objectives.visitPoi.description',
      condition: { type: 'entry', entryId: 'map-poi' },
      destination: { type: 'explore' },
    },
    {
      id: 'media-tour',
      titleKey: 'objectives.mediaTour.title',
      descriptionKey: 'objectives.mediaTour.description',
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
      ],
    },
    {
      id: 'finish-activity',
      titleKey: 'objectives.finishActivity.title',
      descriptionKey: 'objectives.finishActivity.description',
      condition: { type: 'entry', entryId: 'activity' },
      destination: { type: 'activity' },
    },
    {
      id: 'visit-fieldwork',
      titleKey: 'objectives.visitFieldwork.title',
      descriptionKey: 'objectives.visitFieldwork.description',
      condition: { type: 'entry', entryId: 'fieldwork' },
      destination: { type: 'fieldwork', fieldworkId: 'stub' },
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
