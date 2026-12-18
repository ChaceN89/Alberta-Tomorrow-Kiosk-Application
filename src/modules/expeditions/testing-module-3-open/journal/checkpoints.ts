/**
  File: checkpoints.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Name every checkpoint accepted by the open-flow testing module.

  Usage:
  - Map discoveries, objectives, and the quiz definition import these ids.

  Notes:
  - Both POI checkpoints are optional for route access and required only by objectives.
 */
export const openPoiOneVisitedCheckpoint = 'open-map-poi-one-visited'
export const openPoiTwoVisitedCheckpoint = 'open-map-poi-two-visited'
export const openQuizPassedCheckpoint = 'open-quiz-passed'
export const openVideoWatchedCheckpoint = 'open-video-watched'

export const openCheckpoints = [
  openPoiOneVisitedCheckpoint,
  openPoiTwoVisitedCheckpoint,
  openQuizPassedCheckpoint,
  openVideoWatchedCheckpoint,
] as const
