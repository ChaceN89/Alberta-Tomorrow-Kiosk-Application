/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define a map layer: lines or areas drawn from a GeoJSON file.

  Usage:
  - Study areas list their layers; the layers panel toggles and recolours them.

  Notes:
  - Layers are for lines and polygons. A few single points belong in hotspots instead.
  - titleKey is translated in the module's namespace (mapping for the base map).
 */
// Application code
import type { MapPoiTranslationNamespace } from '@/modules/types'

// A set of layers shown together as one dropdown in the layers panel.
export type MapLayerGroup = {
  id: string
  titleKey: string
  titleNamespace?: MapPoiTranslationNamespace
}

export type MapLayerDefinition = {
  id: string // Unique across all study areas, so choices survive switching areas.
  titleKey: string
  titleNamespace?: MapPoiTranslationNamespace // Set for layers shared across maps; defaults to the map's own namespace.
  group?: MapLayerGroup // Layers with a group are listed in its dropdown.
  kind: 'line' | 'polygon'
  dataUrl: string
  color: string // Starting colour; the player can change it.
  defaultVisible?: boolean // Layers start hidden unless this is true.
  nameProperty?: string // Feature property shown in the hover popup; defaults to "name".
  inspectLabelKey?: string // Singular category shown above a feature name in the inspector.
  checkpoints?: {
    onShow?: string // Reached when the learner turns this layer on.
    onInspect?: string // Reached when the learner inspects one of this layer's visible features.
  }
}
