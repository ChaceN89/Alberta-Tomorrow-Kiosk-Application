/**
  File: mapLoadingSettings.ts | Author: Chace Nielson
  Date Created: Nov 9, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure regional terrain coverage and initial scene readiness.

  Usage:
  - Used by terrainSettings and the map startup gate.

  Notes:
  - Tile bounds are rectangular and do not restrict camera navigation.
 */
// Terrain coverage beyond Alberta, not a preload radius. 200 -> 400 permits
// terrain farther outside the province; 100 narrows it. Tiles still load on demand,
// so larger bounds can add requests when those areas enter view. Keep buffers >= 0.
export const MAP_TERRAIN_BUFFER_KM = 200
// Additional western coverage for BC: 200 -> 400 extends it farther west;
// 0 removes only this extra extension, retaining the general buffer above.
export const MAP_TERRAIN_EXTRA_WEST_BUFFER_KM = 200
// Failure deadline in ms: 30000 -> 60000 tolerates slower connections but delays
// the Retry message; 15000 fails sooner. It does not make tile downloads faster.
export const MAP_STARTUP_TIMEOUT_MS = 30_000
// Stable-ready interval: 350 -> 700 waits longer before revealing the map;
// 150 reveals sooner with less time to confirm the scene has settled.
export const MAP_STARTUP_SETTLE_MS = 350
// Reveal fade in ms: 500 -> 1000 is gentler/slower; 250 is snappier.
export const MAP_REVEAL_DURATION_MS = 500
// Pause after the fade, before interaction/startup motion. 500 -> 1000 adds
// breathing room; 250 starts sooner. These delays count toward perceived loading.
export const MAP_STARTUP_MOVEMENT_DELAY_MS = 500

// Derived kilometer-to-degree coverage; tune the buffers, not these calculations.
const latitudeBuffer = MAP_TERRAIN_BUFFER_KM / 111.195
const longitudeBuffer =
  latitudeBuffer / Math.cos(((60 + latitudeBuffer) * Math.PI) / 180)
const extraWestLongitudeBuffer =
  MAP_TERRAIN_EXTRA_WEST_BUFFER_KM /
  111.195 /
  Math.cos(((60 + latitudeBuffer) * Math.PI) / 180)

// Derived [west, south, east, north] terrain bounds, not camera movement limits.
export const MAP_TERRAIN_BOUNDS: [number, number, number, number] = [
  -120 - longitudeBuffer - extraWestLongitudeBuffer,
  49 - latitudeBuffer,
  -110 + longitudeBuffer,
  60 + latitudeBuffer,
]
