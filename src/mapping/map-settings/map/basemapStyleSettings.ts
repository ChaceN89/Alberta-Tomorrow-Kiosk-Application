/*
  File: basemapStyleSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define available background styles, imagery sources, and default selection.

  Usage:
  - Access through mapping/map-settings/globalMapSettings.

  Notes:
  - Static defaults; runtime selections remain in React state.
 */

// Map library
import type { RasterSourceSpecification, StyleSpecification } from 'maplibre-gl'

/*
  Stable identifiers used by controls and module overrides; not visual settings.
*/
const SATELLITE_BASEMAP_STYLE_ID = 'satellite'

const SATELLITE_SOURCE_ID = 'alberta-satellite'

const SATELLITE_LAYER_ID = 'alberta-satellite-imagery'

const SATELLITE_BACKGROUND_LAYER_ID = 'alberta-satellite-background'

/*
  Colour shown behind imagery tiles that have not loaded yet, instead of white squares.
  It only appears while tiles load, so it never changes how loaded imagery looks.

  Lighter (e.g. '#6b7a52'): blends with bright prairie imagery.
  Darker (e.g. '#2f3a2b'): blends with forest and mountain imagery.
*/
const SATELLITE_LOADING_COLOR = '#47543c'

/*
  Milliseconds a newly loaded imagery tile takes to fade in.
  Shorter (e.g. 0): tiles pop in immediately, so gaps close faster but look harsher.
  Longer (e.g. 300): tiles blend in softly, but the loading colour shows longer.
*/
const SATELLITE_TILE_FADE_MILLISECONDS = 120

const SATELLITE_SOURCE: RasterSourceSpecification = {
  type: 'raster',

  tiles: [
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  ],

  /*
    Pixel width/height of a tile supplied by this imagery service.
    Must match the provider's actual tiles; increasing this does not request sharper images.
  */
  tileSize: 256,

  /*
    Highest zoom level requested from the satellite imagery service.
    This limits source detail, not how far the player can zoom the camera.

    Larger (e.g. 20): requests more detailed tiles only if the provider supplies them there.
    Smaller (e.g. 17): enlarges lower-detail imagery sooner, making close views less sharp.
    Check provider coverage before raising this to avoid requests for missing tiles.
  */
  maxzoom: 19,

  /*
    Preserve required provider credits when changing imagery services.
  */
  attribution:
    'Source: Esri, Vantor, Earthstar Geographics, and the GIS User Community',
}

/*
  Raster-only style. Source/layer IDs must match; version is a schema version,
  not a quality control. Imagery URLs determine the actual available detail.
*/
const SATELLITE_BASEMAP_STYLE: StyleSpecification = {
  version: 8,

  sources: {
    [SATELLITE_SOURCE_ID]: SATELLITE_SOURCE,
  },

  layers: [
    {
      id: SATELLITE_BACKGROUND_LAYER_ID,

      type: 'background',

      paint: { 'background-color': SATELLITE_LOADING_COLOR },
    },
    {
      id: SATELLITE_LAYER_ID,

      type: 'raster',

      source: SATELLITE_SOURCE_ID,

      paint: { 'raster-fade-duration': SATELLITE_TILE_FADE_MILLISECONDS },
    },
  ],
}

/*
  Order controls the basemap dropdown, not its default selection.
  New entries need a supported style URL/object and labels in both languages.
*/
const BASEMAP_STYLES = [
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

/*
  Fresh entry/reset default: use 'liberty' for Standard instead of Satellite.
  Explicit module startSatellite true/false overrides this choice. Without a
  module override, map-to-map navigation preserves the user's current selection.
*/
const DEFAULT_BASEMAP_STYLE_ID: BasemapStyleId = SATELLITE_BASEMAP_STYLE_ID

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

export const basemapStyleSettings = {
  /*
    Satellite choice identifier shared by style selection and module startup overrides.
    Defined by SATELLITE_BASEMAP_STYLE_ID above; not a visual tuning control.
  */
  satelliteStyleId: SATELLITE_BASEMAP_STYLE_ID,

  /*
    Available background styles in dropdown order: Standard, Satellite, Dark, Bright, Fiord.
    Edit BASEMAP_STYLES above to reorder or add choices; each needs bilingual labels.
    Used by map controls and getBasemapStyle; order does not select the default.
  */
  styles: BASEMAP_STYLES,

  /*
    Fresh-entry/reset background style, configured by DEFAULT_BASEMAP_STYLE_ID above.
    Use 'satellite' for imagery or 'liberty' for Standard; other options use catalog IDs.
    Explicit module startSatellite overrides still apply; ordinary map navigation
    without an override preserves the current user selection.
  */
  defaultStyleId: DEFAULT_BASEMAP_STYLE_ID,
} as const
