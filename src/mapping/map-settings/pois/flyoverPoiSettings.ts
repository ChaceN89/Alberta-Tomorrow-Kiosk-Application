/*
  File: flyoverPoiSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure flight POI cylinders, labels, fading, and repeat visits.

  Usage:
  - Access through mapping/map-settings/globalMapSettings.

  Notes:
  - Static defaults; runtime selections remain in React state.
 */
export const flyoverPoiSettings = {
  /*
    Horizontal distance from a POI's center that counts as entering its flight cylinder.
    The plane must also be within the allowed height to trigger a visit.

    Larger (e.g. 4000 m): allows visits from farther away and draws wider cylinders.
    Smaller (e.g. 1000 m): requires a closer pass and draws narrower cylinders.
    Each POI can scale this with flyoverRadiusMultiplier. Entry detection, repeat visits,
    and the inside tint use the same scaled radius.
  */
  radiusMeters: 2000,

  /*
    Elevation of the flight cylinder's top, measured in meters above sea level.
    This is not the height above local ground, so high terrain can cover part of a cylinder.

    Larger (e.g. 10000 m): draws taller columns and allows visits at higher elevations.
    Smaller (e.g. 3000 m): draws shorter columns and requires lower flight to enter.
    Cylinders grow from sea level during entry; each POI can scale the top elevation
    with flyoverCylinderHeightMultiplier.
  */
  heightMeters: 6000,

  /*
    Extra height above the visible cylinder top that still counts as a flight visit.
    Expands the detection area without making the cylinder look taller.

    Larger (e.g. 4000 m): lets a plane farther above the visible top trigger the POI.
    Smaller (e.g. 1000 m): requires flight closer to the top.
    Set to 0 for no extra height; entry detection and repeat-visit rearming share this buffer.
  */
  heightPaddingMeters: 2000,

  /*
    Vertical gap between the cylinder top and its marker, in meters.
    Added after each POI's cylinder-height scaling, so all POIs get the same gap.

    Larger (e.g. 500 m): separates the marker farther above the cylinder.
    Smaller (e.g. 0 m): places it directly at the top.
    Markers rise from local terrain to this position during flight entry.
  */
  heightAboveCylinderMeters: 200,

  /*
    Desired space between neighboring flight POI labels, in screen pixels.
    Labels separate after cylinder growth; this does not move the actual POIs.

    Larger (e.g. 8 px): leaves more empty space between labels when displacement limits allow.
    Smaller (e.g. 1 px): fits labels closer together before moving them apart.
  */
  labelGapPixels: 3,

  /*
    Maximum sideways movement allowed when separating overlapping labels, in pixels.

    Larger (e.g. 100 px): gives labels more room to separate but can place them
    farther from the POI they identify.
    Smaller (e.g. 25 px): keeps labels nearer their POIs but may leave more overlaps.
    Upward movement has its own labelMaxLiftPixels limit.
  */
  labelMaxOffsetPixels: 50,

  /*
    Maximum upward movement allowed when separating overlapping labels, in pixels.

    Larger (e.g. 120 px): gives stacked labels more room to separate vertically.
    Smaller (e.g. 40 px): keeps labels nearer their POIs but may leave more overlaps.
    Works with labelGapPixels, the sideways limit, and the top-edge padding.
  */
  labelMaxLiftPixels: 80,

  /*
    Smoothing time in seconds for labels moving to avoid overlaps.
    This controls damping, not a guaranteed finish time or a 95% settling deadline.

    Larger (e.g. 1 s): makes repositioning take longer, leaving labels moving for longer.
    Smaller (e.g. 0.3 s): gets labels into their new arrangement sooner.
    Set to 0 for immediate movement; reduced motion also applies positions immediately.
  */
  labelSmoothingSeconds: 0.65,

  /*
    Minimum space between labels and the top of the map view, in pixels.

    Larger (e.g. 20 px): keeps labels farther below the top edge.
    Smaller (e.g. 4 px): lets labels sit closer to the edge, leaving more room below them.
  */
  labelTopPaddingPixels: 8,

  /*
    How far a POI anchor can be above the map view while its label is pulled to the top edge.
    Measured in screen pixels; only nearby offscreen anchors get this treatment.

    Larger (e.g. 200 px): keeps a label visible for a POI farther above the view.
    Smaller (e.g. 60 px): stops showing that edge label sooner as the POI moves offscreen.
  */
  labelTopPullPixels: 120,

  /*
    Distance over which a pulled top-edge label fades as its anchor moves offscreen.
    Measured in pixels, not time.

    Larger (e.g. 120 px): spreads the opacity change over more anchor movement.
    Smaller (e.g. 30 px): makes the label appear or disappear over a shorter movement.
    Keep above 0 and no greater than labelTopPullPixels so labels can reach full opacity
    by the time their anchors return to the view.
  */
  labelTopFadePixels: 60,

  /*
    Seconds the plane must stay outside a visited cylinder before that POI can trigger again.
    Returning inside too soon restarts the outside timer.

    Larger (e.g. 3 s): requires three seconds outside, reducing immediate repeat popups.
    Smaller (e.g. 0.5 s): permits another visit after only half a second outside.
    Set to 0 for no timed wait; leaving the cylinder is still required.
  */
  rearmDelaySeconds: 1,

  /*
    Horizontal distance from the plane beyond which POI markers and cylinders are invisible.
    Measured in meters; this is visibility distance, not the radius that triggers a visit.

    Larger (e.g. 700000 m / 700 km): starts showing POIs while they are farther away.
    Smaller (e.g. 300000 m / 300 km): hides more distant POIs to reduce screen clutter.
    Keep above fadeDistanceMeters.
  */
  entryDistanceMeters: 500000,

  /*
    Horizontal distance from the plane within which POIs reach full distance-based opacity.
    Between this distance and entryDistanceMeters they fade out as distance increases.

    Larger (e.g. 300000 m / 300 km): makes POIs fully visible while they are farther away.
    Smaller (e.g. 100000 m / 100 km): keeps them partly transparent until the plane gets closer.
    Cylinders also multiply by cylinderOpacity; keep within 0..entryDistanceMeters,
    strictly below the outer visibility distance.
  */
  fadeDistanceMeters: 200000,

  /*
    Seconds for a full opacity change between invisible and fully visible.
    Smaller partial changes take proportionally less time; this is a linear fade.
    POIs begin visible while growing into place, then fade toward the appropriate opacity.

    Larger (e.g. 1.2 s): spreads opacity changes over longer, delaying the visible response.
    Smaller (e.g. 0.3 s): makes visibility catch up to distance changes sooner.
    Set to 0 to apply distance-based visibility immediately.
    Height growth uses flight entry timing instead; reduced motion skips these animations.
  */
  fadeDurationSeconds: 0.6,

  /*
    Maximum opacity of cylinder surfaces, before distance fading.
    Surfaces can be seen from both inside and outside.

    Larger (e.g. 0.5): makes cylinders easier to see but hides more map detail behind them.
    Smaller (e.g. 0.1): leaves more of the landscape visible through the cylinders.
    Keep within 0..1; 0 is invisible and 1 is opaque.
  */
  cylinderOpacity: 0.25,

  /*
    Whether cylinders have a black top rim and camera-facing side edges.
    true draws the outlines; false removes them without hiding the cylinder surfaces.
    Outlines follow distance fading; cylinderOutlineOpacity sets their maximum visibility.
  */
  cylinderOutlineEnabled: true,

  /*
    Maximum opacity of the cylinder rims and camera-facing edges.

    Larger (up to 1): makes the black edges more solid and easier to distinguish.
    Smaller (e.g. 0.3): lets more underlying map detail show through the edges.
    Keep within 0..1; distance fading still applies.
    Only visible when cylinderOutlineEnabled is true.
  */
  cylinderOutlineOpacity: 0.7,

  /*
    Opacity of the screen-wide POI color while the plane is inside a visible cylinder.
    Signals that the player is within that POI's area without blocking controls.

    Larger (e.g. 0.25): covers the map and plane with a stronger color overlay.
    Smaller (e.g. 0.05): changes their colors less, keeping landscape details clearer.
    Keep within 0..1; 0 disables the tint and 1 completely covers the map/plane.
    Uses the visible cylinder's height, not the extra entry-height padding.
  */
  insideTintOpacity: 0.12,

  /*
    Cylinder and inside-tint colors; marker selection colors are configured separately.
    Change hex colors for contrast, not behavior; preserve distinct visit states.
  */
  colors: {
    /*
      Orange selected destination, ahead of completion colors.
    */
    active: '#ea580c',

    /*
      Visited base-map POIs.
    */
    base: '#2563eb',

    /*
      Undiscovered base-map POIs.
    */
    baseUnvisited: '#93c5fd',

    /*
      Module entry points and incomplete expedition POIs.
    */
    module: '#afb9c9',

    /*
      Completed expedition POIs.
    */
    complete: '#16a34a',
  } as const,

  /*
    Time between marker-cluster regrouping checks while flying, in seconds.

    Larger (e.g. 0.4 s): performs fewer layout checks, but groups can stay outdated longer
    as the plane moves.
    Smaller (e.g. 0.1 s): updates grouping sooner after movement but does more layout work.
    Set to 0 to update grouping on every map movement event.
  */
  markerUpdateIntervalSeconds: 0.2,
}
