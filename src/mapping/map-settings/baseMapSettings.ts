/**
  File: baseMapSettings.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define available vector and satellite basemap styles.

  Usage:
  - Imported by AlbertaMap and MapControls.

  Notes:
  - Satellite is represented by a raster-only MapLibre style.
 */
import type { RasterSourceSpecification, StyleSpecification } from 'maplibre-gl'

// Stable identifiers used by controls and module overrides; not visual settings.
export const SATELLITE_BASEMAP_STYLE_ID = 'satellite'
const SATELLITE_SOURCE_ID = 'alberta-satellite'
const SATELLITE_LAYER_ID = 'alberta-satellite-imagery'

const SATELLITE_SOURCE: RasterSourceSpecification = {
  type: 'raster',
  tiles: [
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  ],
  // Match the provider's tile dimensions; 512 is not a request for sharper images.
  tileSize: 256,
  // Highest imagery request zoom. Lowering 19 -> 17 reuses coarser imagery sooner,
  // reducing detail; raising it requires provider coverage at the added zooms.
  // The camera can still zoom closer by enlarging the available tiles.
  maxzoom: 19,
  // Preserve required provider credits when changing imagery services.
  attribution:
    'Source: Esri, Vantor, Earthstar Geographics, and the GIS User Community',
}

// Raster-only style. Source/layer IDs must match; version is a schema version,
// not a quality control. Imagery URLs determine the actual available detail.
const SATELLITE_BASEMAP_STYLE: StyleSpecification = {
  version: 8,
  sources: {
    [SATELLITE_SOURCE_ID]: SATELLITE_SOURCE,
  },
  layers: [
    {
      id: SATELLITE_LAYER_ID,
      type: 'raster',
      source: SATELLITE_SOURCE_ID,
    },
  ],
}

// Order controls the basemap dropdown, not its default selection.
// New entries need a supported style URL/object and labels in both languages.
export const BASEMAP_STYLES = [
  {
    id: 'liberty',
    style: 'https://tiles.openfreemap.org/styles/liberty',
    labelKey: 'view.basemapStyles.liberty',
  },
  {
    id: SATELLITE_BASEMAP_STYLE_ID,
    style: SATELLITE_BASEMAP_STYLE,
    labelKey: 'view.basemapStyles.satellite',
  },
  {
    id: 'dark',
    style: 'https://tiles.openfreemap.org/styles/dark',
    labelKey: 'view.basemapStyles.dark',
  },
  {
    id: 'bright',
    style: 'https://tiles.openfreemap.org/styles/bright',
    labelKey: 'view.basemapStyles.bright',
  },
  {
    id: 'fiord',
    style: 'https://tiles.openfreemap.org/styles/fiord',
    labelKey: 'view.basemapStyles.fiord',
  },
] as const

export type BasemapStyleId = (typeof BASEMAP_STYLES)[number]['id']

// Fresh entry/reset default: use 'liberty' for Standard instead of Satellite.
// Explicit module startSatellite true/false overrides this choice. Without a
// module override, map-to-map navigation preserves the user's current selection.
export const DEFAULT_BASEMAP_STYLE_ID: BasemapStyleId =
  SATELLITE_BASEMAP_STYLE_ID

export function getStartupBasemapStyleId(
  startSatellite?: boolean,
): BasemapStyleId {
  if (startSatellite === undefined) return DEFAULT_BASEMAP_STYLE_ID
  return startSatellite ? SATELLITE_BASEMAP_STYLE_ID : 'liberty'
}

export function getBasemapStyle(styleId: string) {
  const style = BASEMAP_STYLES.find(({ id }) => id === styleId)

  if (!style) {
    throw new Error(`Unknown basemap style "${styleId}"`)
  }

  return style
}
