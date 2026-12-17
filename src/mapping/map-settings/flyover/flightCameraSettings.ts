/*
  File: flightCameraSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure the chase camera, free-look lens, input sensitivity, and terrain following.

  Usage:
  - Access through mapping/map-settings/globalMapSettings.

  Notes:
  - Static defaults; runtime selections remain in React state.
 */
/*
  Shared field of view: the angle of the scene visible during normal flight
  and when first looking around a POI.

  Larger (e.g. 50): shows more surroundings, making distant objects look smaller.
  Smaller (e.g. 25): shows less of the scene, making distant objects look larger.
*/
const FLYOVER_FOV_DEFAULT = 37

export const flightCameraSettings = {
  /*
    Downward tilt of the camera following the plane, measured from an overhead view.
    0 looks straight down; angles approaching 90 look toward the horizon.

    Larger (e.g. 85): shows more distant terrain and may need more terrain tiles.
    Smaller (e.g. 70): looks more toward the ground near the plane.
    Keep below 90 because flight positioning also uses the tangent of this angle.
  */
  pitchDegrees: 80,

  /*
    Approximate seconds for the chase camera to complete 95% of a heading adjustment
    once the plane's target heading stops changing.

    Larger (e.g. 1.2 s): the camera takes longer to catch up after the plane turns.
    Smaller (e.g. 0.3 s): follows heading changes with less visible delay.
    Set to 0 for immediate following.
  */
  bearingSettleSeconds: 0.6,

  /*
    Smallest field of view allowed when zooming during free look or a POI visit.
    A smaller viewing angle makes objects appear larger without moving the plane.

    Larger (e.g. 16): prevents the player from zooming in as closely.
    Smaller (e.g. 4): allows greater magnification for inspecting distant details.
    Keep above 0 and no greater than the normal or initial POI field of view.
  */
  fovZoomInDegrees: 8,

  /*
    Field of view used for the normal forward flight view.
    Change FLYOVER_FOV_DEFAULT above to also update the shared POI opening lens.

    Larger (e.g. 50): shows more surroundings and makes objects look smaller.
    Smaller (e.g. 25): shows a narrower scene with larger-looking objects.
    Keep between fovZoomInDegrees and fovZoomOutDegrees.
  */
  fovDefaultDegrees: FLYOVER_FOV_DEFAULT,

  /*
    Field of view when the player first starts inspecting a POI.
    Uses the shared lens constant unless given its own value here.

    Larger (e.g. 50): opens with more of the POI's surroundings visible.
    Smaller (e.g. 25): opens with greater magnification and less context around it.
    Keep between fovZoomInDegrees and fovZoomOutDegrees.
  */
  fovPoiFreeLookDegrees: FLYOVER_FOV_DEFAULT,

  /*
    Largest field of view allowed while looking around or inspecting a POI.
    Sets how far the player can zoom out, including the end of the plane reveal.

    Larger (e.g. 110): lets the player fit more surroundings into the view.
    Smaller (e.g. 80): prevents such a wide view and keeps objects looking larger.
    Keep below 180 and at least as large as the other field-of-view settings.
  */
  fovZoomOutDegrees: 100,

  /*
    Camera rotation per pixel of mouse movement while looking around.
    Controls how far the view turns for the same mouse drag.

    Larger (e.g. 0.4): a short drag turns the view through a larger angle.
    Smaller (e.g. 0.1): the same drag turns less, so precise aiming needs less care
    but looking far to the side requires a longer drag.
  */
  lookSensitivityDegreesPerPixel: 0.2,

  /*
    Approximate seconds to complete 95% of a requested look or zoom adjustment
    after the mouse or wheel target stops changing.

    Larger (e.g. 1.2 s): the view continues catching up for longer after input stops.
    Smaller (e.g. 0.3 s): follows mouse and wheel input with less delay.
    Set to 0 for immediate adjustment; reduced motion also applies targets immediately.
  */
  lookSettleSeconds: 0.6,

  /*
    Approximate seconds for the view to complete 95% of its rotation back toward
    forward flight after free look ends. The last part continues settling afterward.

    Larger (e.g. 1.6 s): takes longer to rotate back, keeping the side view visible longer.
    Smaller (e.g. 0.4 s): faces forward sooner after free look ends.
    Set to 0 for an immediate return. Lens zoom uses lookSettleSeconds separately.
  */
  lookReturnSettleSeconds: 0.8,

  /*
    Approximate seconds for a fully stabilized, zoomed free-look camera position
    to close 95% of a gap to a stationary plane. Reduces sudden position changes.

    Larger (e.g. 1.5 s): spreads position changes over longer, leaving more camera lag.
    Smaller (e.g. 0.35 s): catches up to the plane's position sooner.
    Set to 0 for immediate following. Partial stabilization blends toward direct following.
  */
  stabilizedFollowSettleSeconds: 0.75,

  /*
    How much the flight lens zoom changes for the same wheel or trackpad scroll.
    Measured in field-of-view degrees per normalized wheel pixel.

    Larger (e.g. 0.08): the same scroll gesture makes a bigger jump in zoom.
    Smaller (e.g. 0.03): each gesture changes zoom less, making a specific view easier
    to reach without overshooting, but requiring more scrolling for a large change.
  */
  wheelSensitivityDegreesPerPixel: 0.04,

  /*
    Distance around the plane used to estimate the ground level for its camera.
    Samples surrounding terrain instead of following every bump directly below.

    Larger (e.g. 4000 m): includes more distant slopes in the ground estimate.
    Smaller (e.g. 1000 m): bases the estimate on terrain closer to the plane.
    Changes the area sampled, not the number of sample points.
  */
  terrainSampleRadiusMeters: 2000,

  /*
    How much the camera's ground estimate favors peaks over average terrain height.
    Blends from the average sampled elevation (0) to the highest sample (1).

    Larger (e.g. 1): nearby peaks raise the camera's ground reference more strongly.
    Smaller (e.g. 0): valleys and lower ground contribute fully to the average.
    Works with terrainSampleRadiusMeters; keep within 0..1.
  */
  terrainHighestWeight: 0.5,

  /*
    Time between checks of the terrain around the plane, in seconds.
    Determines how often the camera receives a new ground-height estimate.

    Larger (e.g. 0.2 s): checks less often, doing less work but noticing slopes later.
    Smaller (e.g. 0.05 s): notices changing terrain sooner but performs more checks.
    Set to 0 to sample on every flight update.
  */
  terrainSampleIntervalSeconds: 0.1,

  /*
    Approximate seconds for the camera's ground reference to complete 95% of a rise
    toward an unchanged higher terrain estimate. Does not change the player's climb speed.

    Larger (e.g. 3 s): takes longer to raise the camera toward the detected terrain.
    Smaller (e.g. 0.75 s): raises the camera sooner when higher terrain is detected.
    Set to 0 to use the higher ground estimate immediately.
  */
  terrainRiseSettleSeconds: 1.5,

  /*
    Approximate seconds for the camera's ground reference to complete 95% of a drop
    toward an unchanged lower terrain estimate. Separate from the player's descent controls.

    Larger (e.g. 8 s): keeps the camera elevated longer while it lowers toward a valley.
    Smaller (e.g. 2 s): brings it down toward the new ground sooner.
    Set to 0 to use the lower estimate immediately. Independent of terrainRiseSettleSeconds.
  */
  terrainFallSettleSeconds: 4.28,
}
