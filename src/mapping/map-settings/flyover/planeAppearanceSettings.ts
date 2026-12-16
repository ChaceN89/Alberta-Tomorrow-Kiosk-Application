/*
  File: planeAppearanceSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure aircraft model alignment, sizing, proximity fading, and visual motion.

  Usage:
  - Access through mapping/map-settings/globalMapSettings.

  Notes:
  - Static defaults; runtime selections remain in React state.
 */
export const planeAppearanceSettings = {
  /*
    Width of the zoom-out range over which the plane becomes visible during a POI visit.
    Measured in field-of-view degrees below flightCameraSettings.fovZoomOutDegrees.

    Larger (e.g. 20): starts revealing the plane before the player has zoomed out as far.
    Smaller (e.g. 5): keeps it hidden until the view is close to its widest zoom.
    Keep above 0.
  */
  poiRevealFovRangeDegrees: 10,

  /*
    Camera-to-plane distance where the model begins fading as the camera gets closer.
    Uses model scene units, not meters, to prevent the camera passing through visible geometry.

    Larger (e.g. 4): starts fading while the camera is farther from the plane.
    Smaller (e.g. 2): keeps the plane fully visible until the camera is closer.
    Keep above fadeEndDistance and recheck after changing model size.
  */
  fadeStartDistance: 3,

  /*
    Camera-to-plane distance where proximity fading makes the model fully invisible.
    Uses the same model scene units as fadeStartDistance.

    Larger (e.g. 2): completely hides the plane while the camera is still farther away.
    Smaller (e.g. 1): keeps some of the plane visible until the camera comes closer.
    Keep within 0..fadeStartDistance, below the start value; recheck after resizing.
  */
  fadeEndDistance: 1.5,

  /*
    The plane model. The FBX nose points along +Z, so it is turned to face away.
    Rotation is model alignment, not steering sensitivity; adjust only for model changes.
  */
  modelRotationDegrees: { x: 0, y: 180, z: 0 },

  /*
    Size of the plane's largest dimension in the overlay scene, not real-world meters.

    Larger (e.g. 3.3): makes the plane take up more of the screen.
    Smaller (e.g. 1.1): leaves more of the map visible around the plane.
    Recheck camera proximity fading after changing.
  */
  size: 2.2,

  /*
    Camera drawing the plane over the map; separate from the map's own camera.
    Positions/targets use [x, y, z] scene units: +x right, +y up, +z toward the rear.

    Larger FOV (e.g. 50): makes the plane appear smaller within a wider view.
    Smaller FOV (e.g. 25): makes the plane fill more of the view.
    Higher camera y (e.g. 5): looks down on the plane from farther above.
    Higher camera z (e.g. 12): moves farther behind the plane, making it look smaller.
    Higher lookAt y (e.g. 2): aims higher; more negative z (e.g. -6) aims farther forward.
    This setup also informs free-look orbit geometry; retest both together.
  */
  view: {
    fov: 35,

    cameraPosition: [0, 3.2, 9],

    lookAt: [0, 1, -3],
  } as const,

  /*
    Visual sideways tilt of the plane at full steering input, in degrees.
    Changes the model's roll, not how quickly the flight changes direction.

    Larger (e.g. 45): tilts the wings farther during turns.
    Smaller (e.g. 15): keeps the wings closer to level during the same turn.
  */
  maxBankDegrees: 30,

  /*
    Visual nose-up/down angle at full climb or descent input, in degrees.
    Changes how the model looks, not the actual rate of altitude change.

    Larger (e.g. 30): points the nose farther up while climbing or down while descending.
    Smaller (e.g. 10): keeps the model closer to level during those movements.
  */
  maxPitchDegrees: 20,

  /*
    Vertical position where the plane starts its entry animation.
    Negative is below center, positive above; one unit is half the screen height.

    More negative (e.g. -3): starts farther below the view before flying into place.
    Closer to zero (e.g. -1): starts nearer the center with less distance to travel.
  */
  enterOffset: -2.2,

  /*
    Nose-up angle used while the plane enters and catches up to the camera.

    Larger (e.g. 30 degrees): makes the entering plane point upward more noticeably.
    Smaller (e.g. 9 degrees): brings it in with the nose closer to level.
  */
  enterPitchDegrees: 18,

  /*
    Horizontal position reached at the end of the plane's departure animation.
    Negative moves left, positive right; one unit is half the screen width.

    More negative (e.g. -3): carries the plane farther left before departure finishes.
    Closer to zero (e.g. -1): finishes nearer the center, potentially still in view.
  */
  exitOffsetX: -2,

  /*
    Vertical position reached at the end of departure, relative to the view center.
    Positive moves up, negative down; one unit is half the screen height.

    Larger positive (e.g. 0.7): makes the departing plane rise farther up the view.
    Smaller positive (e.g. 0.1): keeps its exit path nearer the center.
    Used with exitOffsetX to set the final departure position.
  */
  exitOffsetY: 0.35,

  /*
    Final visual yaw of the plane during departure, in degrees.
    Turns the model's nose sideways without changing flight steering controls.

    More negative (e.g. -90): turns the nose farther in the same direction.
    Closer to zero (e.g. -30): leaves the nose closer to its normal forward direction.
    Changing the sign reverses the turn; coordinate with exitRollDegrees.
  */
  exitYawDegrees: -75,

  /*
    Final visual wing tilt during departure, in degrees.

    More negative (e.g. -60): banks the wings farther in the same direction.
    Closer to zero (e.g. -20): keeps the wings nearer level.
    Changing the sign reverses the bank; pair with exitYawDegrees for a coherent turn.
  */
  exitRollDegrees: -40,

  /*
    Plane size at the end of departure, as a proportion of its normal size.
    A value of 1 leaves the size unchanged.

    Larger (e.g. 0.8): ends at 80% of normal size, so the plane appears to recede less.
    Smaller (e.g. 0.3): ends at 30%, making it look farther away as it leaves.
  */
  exitScale: 0.55,
}
