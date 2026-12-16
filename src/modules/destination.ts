/**
  File: destination.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Describe the places inside an expedition that a learner can go to.

  Usage:
  - Objectives link to destinations and the saved session records the last one visited.

  Notes:
  - Path building lives in routes.ts so URLs stay in one place.
 */

export type ModuleDestination =
  | { type: 'overview' }
  | { type: 'explore'; studyAreaId?: string }
  | { type: 'activity' }
  | { type: 'quiz'; quizId: string }
  | { type: 'fieldwork'; fieldworkId: string }
