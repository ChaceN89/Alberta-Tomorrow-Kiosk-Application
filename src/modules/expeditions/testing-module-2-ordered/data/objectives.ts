/**
  File: objectives.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the ordered testing module's strictly sequential objective list.

  Usage:
  - Registered by the ordered module definition; wording lives in module.testingOrdered.json.

  Notes:
  - Each stage unlocks the next, matching the destination requirements.
  - The activity stage has two free-order sub-objectives.
 */

// Application code
import type { ModuleObjectives } from '@/objectives/types'
import {
  fieldNoteOpenedCheckpoint,
  fieldworkVisitedCheckpoint,
} from '../journal/checkpoints'
import { finalQuiz, gateQuiz } from './quizzes'

export const orderedObjectives: ModuleObjectives = {
  order: 'sequential',
  items: [
    {
      id: 'explore-activity',
      titleKey: 'objectives.exploreActivity.title',
      descriptionKey: 'objectives.exploreActivity.description',
      childOrder: 'any',
      destination: { type: 'activity' },
      children: [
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
      ],
    },
    {
      id: 'pass-gate',
      titleKey: 'objectives.passGate.title',
      condition: { type: 'quiz', quizId: gateQuiz.id },
      destination: { type: 'quiz', quizId: gateQuiz.id },
    },
    {
      id: 'visit-fieldwork',
      titleKey: 'objectives.visitFieldwork.title',
      descriptionKey: 'objectives.visitFieldwork.description',
      condition: {
        type: 'checkpoint',
        checkpointId: fieldworkVisitedCheckpoint,
      },
      destination: { type: 'fieldwork', fieldworkId: 'stub' },
    },
    {
      id: 'pass-final',
      titleKey: 'objectives.passFinal.title',
      condition: { type: 'quiz', quizId: finalQuiz.id },
      destination: { type: 'quiz', quizId: finalQuiz.id },
    },
  ],
}
