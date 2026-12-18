/**
  File: registry.ts | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 16, 2026

  Description:
  - List visible module ids and merge in definitions owned by each module.

  Usage:
  - The registry drives module cards, routes, journal metadata, and progress tools.

  Notes:
  - Keep user-facing module content and configuration in each module folder.
  - The testing module is only registered in development builds.
 */

// Application code
import { testingModule } from './expeditions/testing-module-1/module'
import { orderedTestingModule } from './expeditions/testing-module-2-ordered/module'
import { openTestingModule } from './expeditions/testing-module-3-open/module'
import type { LearningModule } from './types'

const isDevelopment = import.meta.env.VITE_ENVIRONMENT === 'development'

export const modules: readonly LearningModule[] = [
  ...(isDevelopment
    ? [
        { visible: true, id: 'testing-module-1', ...testingModule },
        {
          visible: true,
          id: 'testing-module-2-ordered',
          ...orderedTestingModule,
        },
        { visible: true, id: 'testing-module-3-open', ...openTestingModule },
      ]
    : []),
]

export const visibleModules = modules.filter((module) => module.visible)
