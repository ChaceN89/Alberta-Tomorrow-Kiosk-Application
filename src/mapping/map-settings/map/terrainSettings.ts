/*
  File: terrainSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure terrain coverage, elevation data, exaggeration, and hillshade defaults.

  Usage:
  - Access through mapping/map-settings/globalMapSettings.

  Notes:
  - Static defaults; runtime selections remain in React state.
 */

// Map library
import type { RasterDEMSourceSpecification } from 'maplibre-gl'

/*
  Distance beyond Alberta where elevation tiles are allowed, in kilometers.
  Expands terrain coverage; it does not load all terrain within that distance.

  Larger (e.g. 400 km): allows hills and mountains farther outside the province.
  Smaller (e.g. 100 km): limits terrain to a narrower area around Alberta.
  Tiles load only when needed; wider coverage can add requests as those areas enter view.
  Keep at least 0.
*/
const MAP_TERRAIN_BUFFER_KM = 200

/*
  Extra terrain coverage to the west, beyond the general buffer, in kilometers.
  Keeps more of BC's mountains available when looking or flying west.

  Larger (e.g. 400 km): permits terrain farther into BC.
  Smaller (e.g. 100 km): reduces the extra western coverage.
  Set to 0 to remove only this extension, retaining the general buffer above.
*/
const MAP_TERRAIN_EXTRA_WEST_BUFFER_KM = 200

/*
  Derived kilometer-to-degree coverage; tune the buffers, not these calculations.
*/
const latitudeBuffer = MAP_TERRAIN_BUFFER_KM / 111.195

const longitudeBuffer =
  latitudeBuffer / Math.cos(((60 + latitudeBuffer) * Math.PI) / 180)

const extraWestLongitudeBuffer =
  MAP_TERRAIN_EXTRA_WEST_BUFFER_KM /
  111.195 /
  Math.cos(((60 + latitudeBuffer) * Math.PI) / 180)

/*
  Derived [west, south, east, north] terrain bounds, not camera movement limits.
*/
const MAP_TERRAIN_BOUNDS: [number, number, number, number] = [
  -120 - longitudeBuffer - extraWestLongitudeBuffer,
  49 - latitudeBuffer,
  -110 + longitudeBuffer,
  60 + latitudeBuffer,
]

export const terrainSettings = {
  /*
    General distance of terrain coverage beyond Alberta, in kilometers.
    Larger values permit terrain farther outside the province; smaller values restrict it.
    Tune MAP_TERRAIN_BUFFER_KM above so both coverage and this value stay aligned.
  */
  bufferKm: MAP_TERRAIN_BUFFER_KM,

  /*
    Extra western coverage beyond the general buffer, in kilometers.
    Larger values include more of BC; 0 removes only the extra western extension.
    Tune MAP_TERRAIN_EXTRA_WEST_BUFFER_KM above so the source bounds stay aligned.
  */
  extraWestBufferKm: MAP_TERRAIN_EXTRA_WEST_BUFFER_KM,

  /*
    Derived [west, south, east, north] terrain coverage, not camera limits.
    Adjust the kilometer buffers above rather than editing individual coordinates.
    Used by the DEM source; tiles still load on demand.
  */
  bounds: MAP_TERRAIN_BOUNDS,

  /*
    Stable MapLibre identifiers; renaming requires updating all matching references.
  */
  sourceId: 'alberta-terrain-dem',

  /*
    MapLibre source ID for the elevation data that slope shading reads. It is a separate source
    from the terrain one, because MapLibre warns when one source drives both and renders
    better with two.
  */
  hillshadeSourceId: 'alberta-terrain-hillshade-dem',

  /*
    MapLibre layer ID used when adding, toggling, and restoring slope shading.
    Keep this stable; renaming must stay consistent with all layer references.
  */
  hillshadeLayerId: 'alberta-terrain-hillshade',

  /*
    Lowest terrain height multiplier offered by the exaggeration slider.
    Controls how much the player is allowed to flatten the landscape.

    Larger (e.g. 0.5): prevents flattening below half the source elevation.
    Smaller (down to 0): permits completely flat terrain.
    Keep no greater than defaultExaggeration and exaggerationMax.
  */
  exaggerationMin: 0,

  /*
    Highest terrain height multiplier offered by the exaggeration slider.
    Makes relief more pronounced; it does not improve elevation accuracy.

    Larger (e.g. 5): lets the player stretch elevations up to five times their source height.
    Smaller (e.g. 2): limits the effect to twice the source height.
    Keep at least as large as defaultExaggeration and exaggerationMin.
  */
  exaggerationMax: 3,

  /*
    Amount the terrain exaggeration changes by on each slider step.

    Larger (e.g. 1): each step jumps by a whole height multiplier.
    Smaller (e.g. 0.25): allows quarter-multiplier adjustments, needing more steps
    to cover the same range.
  */
  exaggerationStep: 0.5,

  /*
    Terrain height multiplier when opening or resetting the map.
    A multiplier of 1 uses the elevation heights supplied by the terrain source.

    Larger (e.g. 2): doubles elevations, making mountains and valleys stand out more.
    Smaller (e.g. 0.5): halves elevations, making the landscape look flatter.
    Keep within exaggerationMin..exaggerationMax.
  */
  defaultExaggeration: 1,

  /*
    true adds slope shadows; false gives a flatter appearance without hillshade work.
  */
  hillshadingDefault: true,

  /*
    true starts with terrain relief; false starts flat. The user can still toggle it.
  */
  enabledByDefault: true,

  /*
    Elevation tile source shared by 3D terrain, hillshading, and elevation queries.
    Provider URL, encoding, and tile dimensions must agree; they are not quality sliders.
    Tune the coverage buffers above or supported maxzoom below to change coverage/detail.
  */
  source: {
    type: 'raster-dem',

    tiles: ['https://tiles.mapterhorn.com/{z}/{x}/{y}.webp'],

    /*
      Encoding and pixel dimensions must match the provider, not desired quality.
    */
    encoding: 'terrarium',

    tileSize: 512,

    /*
      Adjust the coverage buffers above; this is not a preload request.
    */
    bounds: MAP_TERRAIN_BOUNDS,

    /*
      Highest zoom level requested from the terrain provider, not a camera zoom limit.
      Mapterhorn supplies no tiles above zoom 15, so raising this would request missing data.

      Smaller (e.g. 13): enlarges lower-detail elevation tiles sooner when zooming in,
      so small terrain features are less distinct. The camera can still zoom closer.
    */
    maxzoom: 15,

    attribution:
      '<a href="https://mapterhorn.com/attribution">© Mapterhorn</a>',
  } satisfies RasterDEMSourceSpecification,
}
