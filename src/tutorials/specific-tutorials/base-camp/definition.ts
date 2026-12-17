/**
  File: definition.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Define the Base Camp onboarding steps and their stable target selectors.

  Usage:
  - Registered by TutorialProvider as the only enabled tutorial.

  Notes:
  - The completion key matches the former intro tutorial to preserve saved progress.
 */

// Application code
import type {
  TutorialDefinition,
  TutorialStepDefinition,
} from '@/tutorials/types'

type BaseCampContentKey =
  'welcome' | 'expeditions' | 'journal' | 'help' | 'finish'

const steps: readonly TutorialStepDefinition<BaseCampContentKey>[] = [
  { id: 'welcome', contentKey: 'welcome' },
  {
    id: 'expeditions',
    contentKey: 'expeditions',
    scrollDurationMs: 700,
    target: {
      selector: '[data-tutorial="expedition-list"]',
      placement: 'above',
    },
  },
  {
    id: 'journal',
    contentKey: 'journal',
    target: {
      selector: '[data-tutorial="journal-button"]',
      placement: 'below',
    },
  },
  {
    id: 'help',
    contentKey: 'help',
    target: {
      selector: '[data-tutorial="help-button"]',
      placement: 'below',
    },
  },
  { id: 'finish', contentKey: 'finish' },
]

export const baseCampTutorial = {
  id: 'base-camp',
  route: '/base-camp',
  autoStartDelayMs: 1_000,
  completionStorageKey: 'alberta-expeditions:intro-tutorial-completed',
  steps,
} as const satisfies TutorialDefinition
