/**
  File: checkpoints.ts | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define one main journal checkpoint for each residential-school POI.

  Usage:
  - Map and media data import these constants.

  Notes:
  - Media milestones are required journal steps declared in steps.ts.
 */
export const stMarysBloodSchoolPoiSelectedCheckpoint =
  'residential-schools-st-marys-blood-poi-selected'
export const stAlbertYouvilleSchoolPoiSelectedCheckpoint =
  'residential-schools-st-albert-youville-poi-selected'
export const lesserSlaveLakeSchoolPoiSelectedCheckpoint =
  'residential-schools-lesser-slave-lake-poi-selected'

export const residentialSchoolCheckpoints = [
  stMarysBloodSchoolPoiSelectedCheckpoint,
  stAlbertYouvilleSchoolPoiSelectedCheckpoint,
  lesserSlaveLakeSchoolPoiSelectedCheckpoint,
] as const
