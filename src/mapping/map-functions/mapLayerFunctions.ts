/**
  File: mapLayerFunctions.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Create and control the shared map's custom sources and layers.

  Usage:
  - Imported by useAlbertaMapController.

  Notes:
  - Basemap style layers are selected by their source-layer metadata.
  - Built-in place symbols are optional; Dark and Fiord omit them.
 */

// Map library
import type { Map as MapLibreMap } from 'maplibre-gl'

// Application code
import {
  albertaBoundarySettings,
  terrainSettings,
} from '@/mapping/map-settings/globalMapSettings'
import { createAlbertaBoundaryWallLayer } from './createAlbertaBoundaryWallLayer'

// Function: Find the first symbol layer so custom imagery stays below labels.
function getFirstSymbolLayerId(map: MapLibreMap) {
  return map.getStyle().layers?.find(({ type }) => type === 'symbol')?.id
}

// Function: Add the elevation source only when it is missing from the style.
export function ensureTerrainSource(map: MapLibreMap) {
  if (map.getSource(terrainSettings.sourceId)) return
  map.addSource(terrainSettings.sourceId, terrainSettings.source)
}

// Function: Add a hillshade layer below labels when it is not already present.
export function ensureHillshadeLayer(map: MapLibreMap) {
  if (!map.getSource(terrainSettings.hillshadeSourceId)) {
    map.addSource(terrainSettings.hillshadeSourceId, terrainSettings.source)
  }
  if (!map.getLayer(terrainSettings.hillshadeLayerId)) {
    map.addLayer(
      {
        id: terrainSettings.hillshadeLayerId,
        type: 'hillshade',
        source: terrainSettings.hillshadeSourceId,
        layout: { visibility: 'visible' },
        paint: {
          'hillshade-exaggeration': 0.5,
          'hillshade-shadow-color': '#473b24',
          'hillshade-highlight-color': '#ffffff',
          'hillshade-accent-color': '#000000',
          'hillshade-illumination-direction': 315,
        },
      },
      getFirstSymbolLayerId(map),
    )
  }
}

// Function: Add the Alberta boundary source, fill, and outline layers.
function ensureAlbertaBoundarySource(map: MapLibreMap) {
  if (!map.getSource(albertaBoundarySettings.sourceId)) {
    map.addSource(albertaBoundarySettings.sourceId, {
      type: 'geojson',
      data: albertaBoundarySettings.url,
    })
  }
}

function ensureAlbertaBoundaryLayers(map: MapLibreMap) {
  ensureAlbertaBoundarySource(map)
  if (!map.getLayer(albertaBoundarySettings.fillLayerId)) {
    map.addLayer(
      {
        id: albertaBoundarySettings.fillLayerId,
        type: 'fill',
        source: albertaBoundarySettings.sourceId,
        paint: {
          'fill-color': albertaBoundarySettings.color,
          'fill-opacity': albertaBoundarySettings.fillOpacity,
        },
      },
      getFirstSymbolLayerId(map),
    )
  }

  if (!map.getLayer(albertaBoundarySettings.outlineLayerId)) {
    map.addLayer(
      {
        id: albertaBoundarySettings.outlineLayerId,
        type: 'line',
        source: albertaBoundarySettings.sourceId,
        paint: {
          'line-color': albertaBoundarySettings.color,
          'line-width': albertaBoundarySettings.lineWidthPixels,
          'line-opacity': albertaBoundarySettings.lineOpacity,
        },
      },
      getFirstSymbolLayerId(map),
    )
  }
}

export function setAlbertaBoundaryWallVisibility(
  map: MapLibreMap,
  isVisible: boolean,
) {
  if (isVisible && albertaBoundarySettings.wallHeightMeters > 0) {
    ensureAlbertaBoundarySource(map)
    if (!map.getLayer(albertaBoundarySettings.wallLayerId))
      map.addLayer(createAlbertaBoundaryWallLayer())
  } else if (map.getLayer(albertaBoundarySettings.wallLayerId)) {
    map.removeLayer(albertaBoundarySettings.wallLayerId)
  }
}

// Function: Create or hide the Alberta boundary layers.
export function setAlbertaBoundaryVisibility(
  map: MapLibreMap,
  isVisible: boolean,
) {
  if (isVisible) {
    ensureAlbertaBoundaryLayers(map)
  }

  const visibility = isVisible ? 'visible' : 'none'
  for (const layerId of [
    albertaBoundarySettings.fillLayerId,
    albertaBoundarySettings.outlineLayerId,
  ]) {
    if (map.getLayer(layerId)) {
      map.setLayoutProperty(layerId, 'visibility', visibility)
    }
  }
}

// Function: Show or hide built-in place icons and labels in the basemap.
export function setBasemapPlacesVisibility(
  map: MapLibreMap,
  isVisible: boolean,
) {
  const placeLayers =
    map
      .getStyle()
      .layers?.filter(
        (layer) =>
          layer.type === 'symbol' &&
          'source-layer' in layer &&
          (layer['source-layer'] === 'poi' || layer['source-layer'] === 'park'),
      ) ?? []

  const visibility = isVisible ? 'visible' : 'none'
  for (const layer of placeLayers) {
    map.setLayoutProperty(layer.id, 'visibility', visibility)
  }
}
