/*
  File: cameraSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure opening views, camera limits, and map camera transitions.

  Usage:
  - Access through mapping/map-settings/globalMapSettings.

  Notes:
  - Static defaults; runtime selections remain in React state.
 */
export const mapCameraSettings = {
  /*
    Farthest-out camera zoom allowed during map navigation.
    Camera zoom levels control how much area fits onscreen, not imagery quality.

    Larger (e.g. 3): stops zooming out sooner, keeping a smaller region onscreen.
    Smaller (down to 0): permits a wider view with more of the world visible.
    Keep no greater than zoomMax.
  */
  zoomMin: 0,

  /*
    Closest-in camera zoom allowed on both base and module maps.

    Larger (e.g. 26): lets the player enlarge the map further, but cannot add detail
    missing from the source imagery.
    Smaller (e.g. 19): stops zooming in earlier, avoiding extremely enlarged tiles.
    Keep at least as large as zoomMin.
  */
  zoomMax: 25,

  /*
    Camera position when opening or resetting the base map; modules can override it.
    Longitude/latitude are coordinates in degrees: increasing longitude moves east,
    and increasing latitude moves north.

    Larger zoom (e.g. 6.4): shows a smaller area with features appearing larger.
    Smaller zoom (e.g. 4.4): fits a wider region onscreen.
    Pitch 0 looks straight down; larger pitch angles show more horizon.
    Bearing 0 faces north and 90 faces east. When 3D starts enabled,
    defaultTerrainPitchDegrees replaces this pitch.
  */
  initialView: {
    longitude: -114.0719,

    latitude: 53.5461,

    zoom: 5.4,

    pitch: 0,

    bearing: 0,
  },

  /*
    Largest camera tilt allowed, measured from a straight-down view in degrees.
    0 is overhead; 90 points toward the horizon.

    Larger (up to 90): allows the player to look farther toward the horizon.
    Smaller (e.g. 80): prevents the lowest viewing angles and shows less distant terrain.
    Flight also uses this limit, so check the flight view after changing it.
  */
  maxPitchDegrees: 90,

  /*
    Camera tilt when starting in 3D without a module-specific opening pitch.

    Larger (e.g. 70): looks across the landscape, showing more horizon.
    Smaller (e.g. 30): looks more toward the ground, making the layout easier to see.
    Keep within 0..maxPitchDegrees.
  */
  defaultTerrainPitchDegrees: 50,

  /*
    Time for the map camera to travel to a selected POI or startup view, in seconds.

    Larger (e.g. 3 s): takes three seconds to reach the destination.
    Smaller (e.g. 0.9 s): reaches it in just under a second.
    Set to 0 for an immediate move.
    Reduced-motion preferences may shorten or skip camera animations.
  */
  poiNavigationDurationSeconds: 1.8,

  /*
    Time for the camera to change tilt when switching between 2D and 3D, in seconds.

    Larger (e.g. 1 s): spreads the camera movement over one second.
    Smaller (e.g. 0.25 s): completes the movement in a quarter of a second.
    Set to 0 for an immediate change.
  */
  terrainTransitionDurationSeconds: 0.5,
}
