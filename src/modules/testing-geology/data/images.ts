/**
  File: images.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define reusable image assets for the geology module.

  Usage:
  - Imported by module settings and journal entries.

  Notes:
  - The landscape image is also the module's journal cover.
 */

// Application code
import { defineImageMediaAsset } from '@/modules/defineImageMediaAsset'

// Assets
import geologyLandscapeSrc from '../assets/natural-landscapes-journal.jpg'

// Alberta landscape image used as the geology module's journal cover.
export const geologyLandscapeJournalImage = defineImageMediaAsset({
  type: 'image',
  src: geologyLandscapeSrc,
})
