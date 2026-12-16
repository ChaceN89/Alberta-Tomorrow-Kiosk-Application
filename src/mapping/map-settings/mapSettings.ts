/**
  File: mapSettings.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Store general map defaults, zoom boundaries, and startup feature visibility.

  Usage:
  - Imported by AlbertaMap to configure the shared map instance and its controls.

  Notes:
  - Specialized basemap, terrain, and POI settings live in separate files.
 */

// Camera zoom limits, not imagery resolution. Raising MIN (e.g. 0 -> 3) prevents
// zooming as far out; lowering MAX (25 -> 19) prevents very close overzoomed views.
// Keep MIN <= MAX. Raising MAX cannot create detail absent from the source tiles.
export const ZOOM_MIN = 0
export const ZOOM_MAX = 25

// Offscreen cache multiplier, not a request to preload this many zoom levels.
// Capacity per source = min(approximate viewport tile count * multiplier, cap).
// With 20 viewport tiles, 10 allows 200 cached tiles; 5 allows 100, 20 allows 400.
// Higher retains more visited imagery/terrain using more memory; lower evicts sooner.
export const MAP_TILE_CACHE_ZOOM_LEVELS = 10
// Tile-count cap per source, not MB or a total memory budget.
// 512 -> 1024 helps only when the viewport-scaled capacity exceeds 512.
// 512 -> 128 limits memory more aggressively but can reload visited areas sooner.
export const MAP_TILE_CACHE_MAX_SIZE = 512

// Base-map opening/reset camera; module startup views can override it.
// Longitude: more positive moves east. Latitude: more positive moves north.
// Zoom 5.4 -> 6.4 roughly doubles map scale; 4.4 shows a wider region.
// Pitch 0 is overhead; larger angles look toward the horizon. Bearing 0 faces
// north, 90 east. With default 3D enabled, DEFAULT_TERRAIN_PITCH replaces pitch.
export const INITIAL_VIEW = {
  longitude: -114.0719,
  latitude: 53.5461,
  zoom: 5.4,
  pitch: 0,
  bearing: 0,
}

// true adds slope shadows; false gives a flatter appearance without hillshade work.
export const HILLSHADING_DEFAULT = true

// true starts with terrain relief; false starts flat. The user can still toggle it.
export const START_IN_3D_DEFAULT = true
// POI/startup camera travel in ms: 1800 -> 900 is quicker; 3000 is more leisurely.
// Reduced-motion preferences may shorten or skip camera animations.
export const POI_NAVIGATION_DURATION = 1800

// Initial/reset visibility: false hides the outline or raised wall independently.
export const ALBERTA_BOUNDARY_DEFAULT = true
export const ALBERTA_BOUNDARY_WALL_DEFAULT = true
// MapLibre identifiers, not tuning knobs; keep references consistent if renamed.
export const ALBERTA_BOUNDARY_SOURCE_ID = 'alberta-boundary'
export const ALBERTA_BOUNDARY_FILL_LAYER_ID = 'alberta-boundary-fill'
export const ALBERTA_BOUNDARY_OUTLINE_LAYER_ID = 'alberta-boundary-outline'
export const ALBERTA_BOUNDARY_WALL_LAYER_ID = 'alberta-boundary-wall'
// Height above smoothed terrain: 400 -> 800 makes the wall more prominent;
// 200 makes it subtler. 0 leaves only the ground boundary. Independent of POIs.
export const ALBERTA_BOUNDARY_WALL_HEIGHT_METERS = 400
// Sample spacing in meters: 1000 -> 500 follows terrain more closely but creates
// more wall geometry/sampling work; 2000 is cheaper and less detailed. Keep > 0.
export const ALBERTA_BOUNDARY_WALL_SAMPLE_METERS = 1000
// Smoothing distance in meters: 5000 -> 10000 softens more local bumps;
// 2500 follows local elevation changes more closely.
export const ALBERTA_BOUNDARY_WALL_SMOOTHING_METERS = 5000
// Outline/fill/wall theme color; choose a contrasting color for the basemap.
export const ALBERTA_BOUNDARY_COLOR = '#204a37'
// Opacities are 0..1: fill 0 -> 0.1 adds a faint provincial wash;
// line 0.95 -> 0.5 makes the outline more transparent. 1 is fully opaque.
export const ALBERTA_BOUNDARY_FILL_OPACITY = 0
export const ALBERTA_BOUNDARY_LINE_OPACITY = 0.95
// Outline width in pixels: 4 -> 6 is bolder; 2 is less visually dominant.
export const ALBERTA_BOUNDARY_LINE_WIDTH = 4
// Provider query, not a detail slider. Replacing it requires compatible GeoJSON
// geometry and longitude/latitude coordinates (outSR=4326).
export const ALBERTA_BOUNDARY_URL =
  'https://services2.arcgis.com/jQV6VMr2Loovu7GU/arcgis/rest/services/Provincial_Boundary_FGDB/FeatureServer/0/query' +
  '?where=1%3D1&outFields=OBJECTID&returnGeometry=true&outSR=4326&f=geojson'
