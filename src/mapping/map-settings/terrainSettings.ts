/**
  File: terrainSettings.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define terrain source, exaggeration, hillshade, and 3D camera settings.

  Usage:
  - Imported by AlbertaMap and MapControls.

  Notes:
  - Exaggeration can be adjusted in half-step increments from 0 to 3.
 */
import type { RasterDEMSourceSpecification } from 'maplibre-gl'
import { MAP_TERRAIN_BOUNDS } from './mapLoadingSettings'

// Stable MapLibre identifiers; renaming requires updating all matching references.
export const TERRAIN_SOURCE_ID = 'alberta-terrain-dem'
export const HILLSHADE_LAYER_ID = 'alberta-terrain-hillshade'

// Exaggeration slider limits: 0 flattens relief, 1 uses source elevations,
// 2 doubles elevation differences. Raising MAX (3 -> 5) permits more dramatic
// relief, not better elevation accuracy. Keep MIN <= DEFAULT <= MAX.
export const TERRAIN_EXAGGERATION_MIN = 0
export const TERRAIN_EXAGGERATION_MAX = 3
// Slider increment: 0.5 -> 0.25 allows finer control; 1 gives whole-number steps.
export const TERRAIN_EXAGGERATION_STEP = 0.5
// Initial/reset exaggeration: 1 -> 2 emphasizes relief; 0.5 softens it.
export const DEFAULT_TERRAIN_EXAGGERATION = 1

// Camera tilt in degrees: 0 is overhead, 90 is the horizon. Lowering MAX to 80
// limits horizon-heavy views; flight also uses this limit, so test its camera.
export const MAX_CAMERA_PITCH = 90
// Opening 3D tilt: 50 -> 70 shows more horizon; 30 is more top-down.
// Module startup cameras can override this. Keep within 0..MAX_CAMERA_PITCH.
export const DEFAULT_TERRAIN_PITCH = 50
// 2D/3D camera transition in ms: 500 -> 1000 is slower; 250 is quicker.
export const TERRAIN_TRANSITION_DURATION = 500

export const TERRAIN_SOURCE: RasterDEMSourceSpecification = {
  type: 'raster-dem',
  tiles: ['https://tiles.mapterhorn.com/{z}/{x}/{y}.webp'],
  // Encoding and pixel dimensions must match the provider, not desired quality.
  encoding: 'terrarium',
  tileSize: 512,
  // Adjust regional coverage in mapLoadingSettings; this is not a preload request.
  bounds: MAP_TERRAIN_BOUNDS,
  // Mapterhorn has no tiles above 15. Raising this causes missing-tile requests;
  // lowering it (15 -> 13) reuses coarser elevations sooner, losing terrain detail.
  maxzoom: 15,
  attribution: '<a href="https://mapterhorn.com/attribution">© Mapterhorn</a>',
}
