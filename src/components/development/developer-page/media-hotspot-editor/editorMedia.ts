/**
  File: editorMedia.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Select the image, message, and 3D model samples used by the hotspot editor.

  Usage:
  - Imported by useMediaHotspotEditor; keep the aliases stable when swapping assets.

  Notes:
  - Update a translation namespace too when selecting an asset from another module.
 */

// Application code
import { foxDenImage as EditorImage } from '@/modules/expeditions/testing-module-1/data/images'
import { foxFieldMessage as EditorMessage } from '@/modules/expeditions/testing-module-1/data/messages'
import { oilBarrelModelAsset as EditorModel } from '@/modules/expeditions/testing-module-1/data/models'

export const editorMedia = {
  image: {
    asset: EditorImage,
    translationNamespace: 'testing',
  },
  message: {
    asset: EditorMessage,
    translationNamespace: 'testing',
  },
  model: {
    asset: EditorModel,
    translationNamespace: 'testing',
  },
} as const
