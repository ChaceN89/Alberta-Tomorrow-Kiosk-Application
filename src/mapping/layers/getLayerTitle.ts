/**
  File: getLayerTitle.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Translate a layer's title, using its own namespace when it has one.

  Usage:
  - Called by the layers panel, the hover popup, and the profile page.

  Notes:
  - Shared layers set titleNamespace so the same title works on the base map and in any module.
 */

// Localization
import type { i18n as I18n } from 'i18next'

// Application code
import type { MapPoiTranslationNamespace } from '@/modules/types'
import type { MapLayerDefinition, MapLayerGroup } from './types'

export function getLayerTitle(
  i18n: I18n,
  layer: MapLayerDefinition,
  fallbackNamespace: MapPoiTranslationNamespace,
) {
  return i18n.t(layer.titleKey, {
    ns: layer.titleNamespace ?? fallbackNamespace,
    defaultValue: layer.titleKey,
  })
}

export function getLayerGroupTitle(
  i18n: I18n,
  group: MapLayerGroup,
  fallbackNamespace: MapPoiTranslationNamespace,
) {
  return i18n.t(group.titleKey, {
    ns: group.titleNamespace ?? fallbackNamespace,
    defaultValue: group.titleKey,
  })
}

export function getLayerInspectLabel(
  i18n: I18n,
  layer: MapLayerDefinition,
  fallbackNamespace: MapPoiTranslationNamespace,
) {
  if (!layer.inspectLabelKey)
    return getLayerTitle(i18n, layer, fallbackNamespace)
  return i18n.t(layer.inspectLabelKey, {
    ns: layer.titleNamespace ?? fallbackNamespace,
    defaultValue: layer.inspectLabelKey,
  })
}
