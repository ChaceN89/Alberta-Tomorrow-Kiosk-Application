/**
  File: routes.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Build the canonical overview, activity, quiz, fieldwork, and explore URLs.

  Usage:
  - Shared navigation, preload logic, and saved sessions use these route helpers.

  Notes:
  - Module IDs remain stable while the public route structure evolves.
  - Every path below the overview starts with /expeditions/:moduleId.
 */

// Application code
import type { ModuleDestination } from './destination'

function moduleRouteBase(moduleId: string) {
  return `/expeditions/${encodeURIComponent(moduleId)}`
}

export function getModuleOverviewPath(moduleId: string) {
  return moduleRouteBase(moduleId)
}

export function getModuleActivityPath(moduleId: string) {
  return `${moduleRouteBase(moduleId)}/activity`
}

export function getModuleExplorePath(moduleId: string) {
  return `${moduleRouteBase(moduleId)}/explore`
}

// The list of quizzes; with a single quiz it redirects to that quiz.
export function getModuleQuizListPath(moduleId: string) {
  return `${moduleRouteBase(moduleId)}/quizzes`
}

export function getModuleQuizPath(moduleId: string, quizId: string) {
  return `${getModuleQuizListPath(moduleId)}/${encodeURIComponent(quizId)}`
}

// The list of fieldwork sessions; with a single session it redirects to that session.
export function getModuleFieldworkListPath(moduleId: string) {
  return `${moduleRouteBase(moduleId)}/field-work`
}

export function getModuleFieldworkPath(moduleId: string, fieldworkId: string) {
  return `${getModuleFieldworkListPath(moduleId)}/${encodeURIComponent(fieldworkId)}`
}

// Resolve any destination inside an expedition to its URL.
export function getDestinationPath(
  moduleId: string,
  destination: ModuleDestination,
) {
  switch (destination.type) {
    case 'overview':
      return getModuleOverviewPath(moduleId)
    case 'explore':
      return getModuleExplorePath(moduleId)
    case 'activity':
      return getModuleActivityPath(moduleId)
    case 'quiz':
      return getModuleQuizPath(moduleId, destination.quizId)
    case 'fieldwork':
      return getModuleFieldworkPath(moduleId, destination.fieldworkId)
  }
}
