/*
  File: albertaBoundarySettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure provincial boundary visibility, appearance, and terrain-following walls.

  Usage:
  - Access through mapping/map-settings/globalMapSettings.

  Notes:
  - Static defaults; runtime selections remain in React state.
 */
export const albertaBoundarySettings = {
  /*
    Whether the ground-level provincial boundary is visible when opening or resetting.
    true shows the outline/fill; false hides them. The raised wall has its own setting.
  */
  enabledByDefault: true,

  /*
    Initial/reset visibility of the raised provincial wall.
    true shows it; false hides it independently of the ground outline.
    The map view controls can still toggle it during exploration.
  */
  wallEnabledByDefault: true,

  /*
    MapLibre identifiers, not tuning knobs; keep references consistent if renamed.
  */
  sourceId: 'alberta-boundary',

  /*
    MapLibre ID for the provincial fill layer, used by layer creation and visibility.
    Not a visual control; keep references consistent if renamed.
  */
  fillLayerId: 'alberta-boundary-fill',

  /*
    MapLibre ID for the ground-level provincial outline.
    Used when creating/toggling the outline; renaming must preserve matching references.
  */
  outlineLayerId: 'alberta-boundary-outline',

  /*
    MapLibre ID for the raised boundary wall and its startup-readiness checks.
    Not a height control; keep matching references consistent if renamed.
  */
  wallLayerId: 'alberta-boundary-wall',

  /*
    Height of the raised provincial wall above its smoothed ground reference, in meters.

    Larger (e.g. 800 m): makes a taller wall that is easier to see from distant views.
    Smaller (e.g. 200 m): makes a shorter wall that covers less of the landscape.
    Set to 0 to leave no raised wall height; POI cylinder heights are independent.
  */
  wallHeightMeters: 400,

  /*
    Distance between terrain samples along the boundary wall, in meters.
    Controls how closely the wall's base follows changes in ground elevation.

    Larger (e.g. 2000 m): uses fewer samples and wall segments, reducing work but
    potentially missing short ridges or dips.
    Smaller (e.g. 500 m): follows those changes more closely but creates more geometry.
    Keep above 0.
  */
  wallSampleMeters: 1000,

  /*
    Distance used to average ground elevations along the wall, in meters.
    Prevents every small terrain bump from making the wall's height jump.

    Larger (e.g. 10000 m): averages over longer stretches, removing more small rises and dips.
    Smaller (e.g. 2500 m): preserves more local height changes in the wall's base.
  */
  wallSmoothingMeters: 5000,

  /*
    Outline/fill/wall theme color; choose a contrasting color for the basemap.
  */
  color: '#204a37',

  /*
    Opacity of the color covering the area inside Alberta's ground boundary.
    0 leaves the map unchanged; 1 completely covers it with the boundary color.

    Larger (e.g. 0.2): adds a more visible provincial color overlay.
    Smaller (down to 0): lets more underlying map detail show through.
    Keep within 0..1; this does not change the outline or raised wall.
  */
  fillOpacity: 0,

  /*
    Opacity of the line drawn along Alberta's ground boundary.

    Larger (up to 1): makes the boundary color more solid and easier to distinguish.
    Smaller (e.g. 0.5): lets more map detail show through the line.
    Keep within 0..1; 0 hides it. Independent of the fill and raised wall appearance.
  */
  lineOpacity: 0.95,

  /*
    Width of the ground-level boundary line on the screen, in pixels.

    Larger (e.g. 6 px): makes the border easier to spot but covers more map detail.
    Smaller (e.g. 2 px): shows more of the map beside a thinner border.
  */
  lineWidthPixels: 4,

  /*
    Provider query, not a detail slider. Replacing it requires compatible GeoJSON
    geometry and longitude/latitude coordinates (outSR=4326).
  */
  url:
    'https://services2.arcgis.com/jQV6VMr2Loovu7GU/arcgis/rest/services/Provincial_Boundary_FGDB/FeatureServer/0/query' +
    '?where=1%3D1&outFields=OBJECTID&returnGeometry=true&outSR=4326&f=geojson',
}
