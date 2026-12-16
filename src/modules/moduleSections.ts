/**
  File: moduleSections.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - List the parts of an expedition a player can open: overview, map, activity, fieldwork, and quizzes.

  Usage:
  - Section links, the navbar expedition menu, and the map rail read this to build their buttons.

  Notes:
  - Only sections the module defines are returned, in a fixed order.
  - Fieldwork and quizzes point at their list pages, which redirect when there is only one item.
 */

// Application code
import type { LearningModule } from './types'
import {
  getModuleActivityPath,
  getModuleExplorePath,
  getModuleFieldworkListPath,
  getModuleOverviewPath,
  getModuleQuizListPath,
} from './routes'

export type ModuleSectionId =
  'overview' | 'explore' | 'activity' | 'fieldwork' | 'quizzes'

export type ModuleSection = {
  id: ModuleSectionId
  path: string
}

export function getModuleSections(module: LearningModule): ModuleSection[] {
  const sections: ModuleSection[] = [
    { id: 'overview', path: getModuleOverviewPath(module.id) },
  ]

  if (module.map) {
    sections.push({ id: 'explore', path: getModuleExplorePath(module.id) })
  }
  if (module.activityPage) {
    sections.push({ id: 'activity', path: getModuleActivityPath(module.id) })
  }
  if (module.fieldwork?.length) {
    sections.push({
      id: 'fieldwork',
      path: getModuleFieldworkListPath(module.id),
    })
  }
  if (module.quizzes?.length) {
    sections.push({ id: 'quizzes', path: getModuleQuizListPath(module.id) })
  }

  return sections
}
