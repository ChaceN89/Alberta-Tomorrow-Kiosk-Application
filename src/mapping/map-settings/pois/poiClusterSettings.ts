/*
  File: poiClusterSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure marker grouping controls and cluster-click camera navigation.

  Usage:
  - Access through mapping/map-settings/globalMapSettings.

  Notes:
  - Static defaults; runtime selections remain in React state.
 */
export const poiClusterSettings = {
  /*
    Starting distance for grouping nearby POI markers into clusters, in screen pixels.
    Measured on the display, not as a real-world distance between locations.

    Larger (e.g. 120 px): combines markers spread farther apart, reducing marker clutter.
    Smaller (e.g. 40 px): keeps more markers separate unless they nearly overlap.
  */
  defaultRadiusPixels: 75,

  /*
    Lowest grouping distance the player can select with the cluster slider.

    Larger (e.g. 20 px): requires some grouping even at the slider's lowest position.
    Smaller (down to 0): lets the player disable clustering entirely.
    Keep no greater than defaultRadiusPixels and maxRadiusPixels.
  */
  minRadiusPixels: 0,

  /*
    Highest grouping distance the player can select with the cluster slider.

    Larger (e.g. 240 px): permits grouping markers spread across more of the screen.
    Smaller (e.g. 100 px): prevents combining markers that are farther apart.
    Keep at least as large as defaultRadiusPixels and minRadiusPixels.
  */
  maxRadiusPixels: 160,

  /*
    Change in grouping distance for each step of the cluster slider.

    Larger (e.g. 10 px): changes grouping more with each step and takes fewer steps
    to cross the range.
    Smaller (e.g. 1 px): allows pixel-by-pixel adjustments but needs more steps.
  */
  radiusStepPixels: 5,

  /*
    Extra zoom after reaching the calculated level where a clicked cluster separates.
    Controls how closely the camera frames the newly separated markers.

    Larger (e.g. 3): moves closer, making individual locations larger onscreen.
    Smaller (e.g. 0): stops at the split zoom, leaving more surroundings visible.
    The shared maximum camera zoom still limits the result.
  */
  zoomOvershoot: 2,

  /*
    Time for the camera to move into a selected cluster, in seconds.

    Larger (e.g. 1.6 s): spends longer moving toward the separated markers.
    Smaller (e.g. 0.4 s): reaches them sooner with faster camera movement.
    Set to 0 for an immediate move.
    Reduced-motion preferences may shorten or skip the animation.
  */
  zoomDurationSeconds: 0.8,
}
