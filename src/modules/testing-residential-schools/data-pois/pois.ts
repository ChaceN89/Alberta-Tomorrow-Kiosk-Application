/**
  File: pois.ts | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define residential-school POI locations and their completion requirements.

  Usage:
  - Combined with map settings by the module definition.

  Notes:
  - Coordinates use longitude, latitude order.
 */

// Application code
import type { ModuleMapPoi } from '@/modules/types'
import { LesserSlaveLakeResidentialSchoolPoi } from './module-pois/LesserSlaveLakeResidentialSchoolPoi'
import { residentialSchoolsExpeditionPoi } from './residentialSchoolsExpeditionPoiDefinition'
import { StMarysBloodPoi } from './module-pois/StMarysBloodPoi'
import {
  lesserSlaveLakeSchoolPoiSelectedCheckpoint,
  stAlbertYouvilleSchoolPoiSelectedCheckpoint,
  stMarysBloodSchoolPoiSelectedCheckpoint,
} from '../journal/checkpoints'
import {
  lesserSlaveLakeAudioFinishedStep,
  stAlbertYouvilleMessageOpenedStep,
  stAlbertYouvilleVideoFinishedStep,
  stMarysBloodSchoolAudioFinishedStep,
  stMarysBloodSchoolPhotoViewedStep,
} from '../journal/steps'

export const residentialSchoolMapPois = [
  {
    id: 'st-marys-blood',
    flyoverPoiFov: 37,
    infoContent: StMarysBloodPoi,
    coordinates: [-113.45, 49.2],
    titleKey: 'activity.schools.st-marys-blood.name',
    iconCategory: 'residentialSchool',
    poiSelectedCheckpointId: stMarysBloodSchoolPoiSelectedCheckpoint,
    infoJournalSteps: {
      photoViewed: stMarysBloodSchoolPhotoViewedStep,
      audioFinished: stMarysBloodSchoolAudioFinishedStep,
    },
  },
  {
    ...residentialSchoolsExpeditionPoi,
    poiSelectedCheckpointId: stAlbertYouvilleSchoolPoiSelectedCheckpoint,
    infoJournalSteps: {
      videoFinished: stAlbertYouvilleVideoFinishedStep,
      messageOpened: stAlbertYouvilleMessageOpenedStep,
    },
  },
  {
    id: 'lesser-slave-lake-residential-school',
    flyoverPoiFov: 37,
    infoContent: LesserSlaveLakeResidentialSchoolPoi,
    coordinates: [-116.126, 55.515],
    titleKey: 'activity.schools.lesser-slave-lake.name',
    iconCategory: 'residentialSchool',
    poiSelectedCheckpointId: lesserSlaveLakeSchoolPoiSelectedCheckpoint,
    infoJournalSteps: {
      audioFinished: lesserSlaveLakeAudioFinishedStep,
    },
  },
] as const satisfies readonly ModuleMapPoi[]
