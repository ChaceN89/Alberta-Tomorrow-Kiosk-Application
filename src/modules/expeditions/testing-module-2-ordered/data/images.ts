/**
  File: images.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Reuse testing module 1's fox family image with this module's own hotspot checkpoints.

  Usage:
  - The ordered module's journal entry and activity page open it in the media viewer.

  Notes:
  - Only the hotspot checkpoint ids change; the picture and copy keys are shared sample data.
 */

// Application code
import { defineImageMediaAsset } from '@/modules/defineImageMediaAsset'
import { foxFamilyImage } from '../../testing-module-1/data/images'
import {
  foxFamilyCubOneCheckpoint,
  foxFamilyCubTwoCheckpoint,
} from '../journal/checkpoints'

const [cubOne, cubTwo] = foxFamilyImage.hotspots

export const orderedFoxFamilyImage = defineImageMediaAsset({
  ...foxFamilyImage,
  hotspots: [
    { ...cubOne, checkpointId: foxFamilyCubOneCheckpoint },
    { ...cubTwo, checkpointId: foxFamilyCubTwoCheckpoint },
  ],
})
