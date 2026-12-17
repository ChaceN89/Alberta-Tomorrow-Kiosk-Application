/*
  File: flightTransitionSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure flight spawning, entry and exit, and travel to POI destinations.

  Usage:
  - Access through mapping/map-settings/globalMapSettings.

  Notes:
  - Static defaults; runtime selections remain in React state.
 */
export const flightTransitionSettings = {
  /*
    Starting flight altitude above sampled ground, unless a module supplies startAltitude.

    Larger (e.g. 6000 m): starts higher, showing a wider area around the plane.
    Smaller (e.g. 1500 m): starts closer to the terrain, with nearby features looking larger.
    Keep within the flight motion altitude limits.
  */
  startAltitudeMeters: 3000,

  /*
    Starting altitude for direct flight links and the fresh/reset base map's southern spawn.

    Larger (e.g. 60000 m): begins with a wider overview and more ground visible.
    Smaller (e.g. 20000 m): begins lower, making individual landscape features larger.
    Keep within the flight motion altitude limits.
  */
  linkStartAltitudeMeters: 40000,

  /*
    How far behind the current map center the plane starts, relative to camera look-ahead.
    Leaves the area the player was viewing ahead of the plane rather than directly below it.

    Larger (e.g. 2): starts farther behind that area, leaving more distance to fly toward it.
    Smaller (e.g. 0.5): starts closer to it. Set to 0 to spawn at the map center.
  */
  startBackupScale: 1,

  /*
    Exact plane position for a fresh/reset base map whose camera has not moved.
    The 2D/3D toggle is exempt. Module maps always use their own camera/startup.
    Longitude/latitude are degrees; heading 0 points north toward Alberta.
    Increasing longitude moves the spawn east; decreasing it moves west.
    Increasing latitude moves north; decreasing it moves south.
    Heading 90 faces east, 180 south, and 270 west.
    These change the plane's spawn, not the normal map opening camera.
  */
  baseMapInitialSpawn: {
    longitude: -113.5,

    latitude: 47,

    headingDegrees: 0,
  } as const,

  /*
    Time for the camera to move to the southern spawn before the normal flight entry.
    The plane stays hidden and stationary until this extra camera move finishes.

    Larger (e.g. 2.4 s): spends longer traveling to the spawn before entry begins.
    Smaller (e.g. 0.6 s): reaches the spawn sooner, shortening the wait to enter flight.
    Set to 0 to skip relocation time.
  */
  baseMapRelocationDurationSeconds: 1.2,

  /*
    Duration in seconds of the transition into flight, including the plane's arrival.

    Larger (e.g. 4.2 s): brings the plane into view over a longer period.
    Smaller (e.g. 1.05 s): completes entry sooner so normal flight begins earlier.
    Set to 0 for immediate entry after any separate spawn relocation.
    Reduced-motion preferences may skip the animation.
  */
  enterDurationSeconds: 2.1,

  /*
    Time in seconds for the plane's departure animation when leaving flight.

    Larger (e.g. 2 s): shows the plane leaving over two seconds.
    Smaller (e.g. 0.5 s): finishes the departure in half a second.
    Set to 0 to hide the plane immediately. Reduced motion may skip the animation.
    The map camera uses a separate exitCameraDurationSeconds.
  */
  exitDurationSeconds: 1,

  /*
    Map zoom level reached after leaving flight.
    Sets how much of the surrounding area is visible once the exit camera settles.

    Larger (e.g. 11): ends closer to the ground with a smaller area onscreen.
    Smaller (e.g. 9): ends with a wider regional overview.
    Used with exitPitchDegrees; keep within the shared camera zoom limits.
  */
  exitZoom: 10,

  /*
    Map camera tilt after leaving flight, measured from a straight-down view.

    Larger (e.g. 75): looks farther across the landscape toward the horizon.
    Smaller (e.g. 30): looks more toward the ground near the camera center.
    Used with exitZoom; keep within 0..mapCameraSettings.maxPitchDegrees.
  */
  exitPitchDegrees: 60,

  /*
    Seconds for the map camera to reach exitZoom and exitPitchDegrees after flight.
    Separate from how long the plane's departure animation lasts.

    Larger (e.g. 3.2 s): takes longer to reach the final map view.
    Smaller (e.g. 0.8 s): settles the map view in under a second.
    Set to 0 for an immediate camera change.
  */
  exitCameraDurationSeconds: 1.6,

  /*
    Time in seconds to carry the plane toward a map marker selected during flight.
    The plane climbs on the way, returns to its starting altitude, and stops before the POI.

    Larger (e.g. 2.4 s): takes longer to travel to the POI, making the approach easier to follow.
    Smaller (e.g. 0.6 s): reaches the POI sooner, with faster movement across the map.
    Set to 0 to arrive immediately.
    Arrival framing and speed are controlled separately below.
  */
  poiTravelDurationSeconds: 1.2,

  /*
    Base speed after traveling to a selected POI, before the altitude speed multiplier.
    Only slows the plane to this speed; a plane already moving slower is not accelerated.

    Larger (e.g. 1000 m/s): permits faster onward movement after arriving.
    Smaller (e.g. 250 m/s): slows the approach more, leaving more time near the POI.
  */
  poiArrivalSpeedMetersPerSecond: 500,

  /*
    Target peak altitude for automatic travel to a POI, calculated as a share of trip distance.
    Longer trips can therefore climb higher than short ones.

    Larger (e.g. 0.4): makes the approach climb through a higher arc.
    Smaller (e.g. 0.1): keeps the approach closer to its starting altitude.
    The peak cannot be below the starting altitude or above the flight altitude limit.
  */
  poiPeakAltitudeRatio: 0.2,

  /*
    Distance left between the plane and a selected POI at the end of automatic travel.
    Scales the camera's normal look-ahead distance; 1 frames the POI at the view center.

    Larger (e.g. 1.5): stops farther before the POI, leaving it farther ahead.
    Smaller (e.g. 0.5): brings the plane closer to the POI before travel stops.
  */
  poiArrivalViewScale: 1,
}
