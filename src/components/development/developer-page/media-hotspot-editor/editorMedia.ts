/**
  File: editorMedia.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Select the image, message, and 3D model samples used by the hotspot editor.

  Usage:
  - Imported by useMediaHotspotEditor; keep the aliases stable when swapping assets.

  Notes:
  - Update a translation namespace too when selecting an asset from another module.
 */

// Application code
import { foxDenImage as EditorImage } from '@/modules/testing-foxes-of-alberta/data/images'
import { foxFieldMessage as EditorMessage } from '@/modules/testing-foxes-of-alberta/data/messages'
import { oilBarrelModelAsset as EditorModel } from '@/modules/testing-geology/data/models'

export const editorMedia = {
  image: {
    asset: EditorImage,
    translationNamespace: 'wildlifeFinder',
  },
  message: {
    asset: EditorMessage,
    translationNamespace: 'wildlifeFinder',
  },
  model: {
    asset: EditorModel,
    translationNamespace: 'geology',
  },
} as const
