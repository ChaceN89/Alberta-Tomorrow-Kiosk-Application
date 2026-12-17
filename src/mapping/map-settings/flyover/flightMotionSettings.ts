/*
  File: flightMotionSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure flight altitude limits, speed, throttle, steering, and simulation steps.

  Usage:
  - Access through mapping/map-settings/globalMapSettings.

  Notes:
  - Static defaults; runtime selections remain in React state.
 */
export const flightMotionSettings = {
  /*
    Lowest allowed flight altitude above the sampled ground level, in meters.
    Limits how far the player can descend with the flight controls.

    Larger (e.g. 500 m): prevents flight as close to the ground.
    Smaller (e.g. 50 m): allows lower passes with more nearby terrain filling the view.
    Keep above 0 and below maxAltitudeMeters; starting altitudes must fit this range.
  */
  minAltitudeMeters: 100,

  /*
    Highest allowed flight altitude above the sampled ground level, in meters.
    Also defines where the altitude-based speed boost reaches its maximum.

    Larger (e.g. 150000 m): permits higher flight and moves the maximum boost higher.
    Smaller (e.g. 50000 m): limits climbing sooner and reaches that boost lower down.
    Keep above minAltitudeMeters and at least as high as configured starting altitudes.
  */
  maxAltitudeMeters: 100000,

  /*
    Minimum target climb/descent rate while holding the altitude controls, in m/s.
    Flight uses whichever is faster: this rate or altitude times altitudeChangeScale.

    Larger (e.g. 440 m/s): permits faster height changes where this fixed rate wins.
    Smaller (e.g. 110 m/s): slows those height changes, giving more time to release
    the control near the desired height. The proportional rate may still be faster.
  */
  altitudeChangeRateMetersPerSecond: 220,

  /*
    Climb/descent rate proportional to the plane's height above sampled ground.
    For example, 1 requests a rate equal to that height each second.

    Larger (e.g. 1): covers large height differences faster when flying high.
    Smaller (e.g. 0.25): takes longer to climb or descend through those heights.
    altitudeChangeRateMetersPerSecond still supplies a minimum rate.
  */
  altitudeChangeScale: 0.5,

  /*
    Lowest base speed the player can select with the throttle, in meters per second.
    The altitude multiplier is applied afterward, so actual speed can be higher.

    Larger (e.g. 200 m/s): prevents very slow travel even at minimum throttle.
    Smaller (e.g. 50 m/s): permits slower passes with more time to inspect a location.
    Keep above 0, below maxSpeedMetersPerSecond, and no greater than the default speed.
  */
  minSpeedMetersPerSecond: 100,

  /*
    Base speed when a flight starts without a module-specific startSpeed override.
    Actual ground travel also depends on the altitude multiplier.

    Larger (e.g. 2100 m/s): starts covering the map faster before any throttle input.
    Smaller (e.g. 700 m/s): starts with more time to steer and inspect surroundings.
    Keep between minSpeedMetersPerSecond and maxSpeedMetersPerSecond.
  */
  defaultSpeedMetersPerSecond: 1400,

  /*
    Highest base speed the player can request at full throttle, before altitude scaling.

    Larger (e.g. 6000 m/s): allows faster cross-map travel at full throttle.
    Smaller (e.g. 3000 m/s): limits travel speed, giving more time to react to POIs.
    Keep above the minimum speed and at least as high as the default base speed.
  */
  maxSpeedMetersPerSecond: 4200,

  /*
    Seconds to move the requested throttle from minimum to maximum, or back,
    while holding full throttle input. Actual acceleration is controlled separately.

    Larger (e.g. 3 s): requires a longer key hold, making small throttle changes easier.
    Smaller (e.g. 0.8 s): crosses the requested speed range with a shorter key hold.
    Keep above 0; this is throttle selection time, not time to reach the actual speed.
  */
  throttleSweepSeconds: 1.67,

  /*
    Approximate seconds to complete 95% of acceleration toward an unchanged faster
    target speed. The final part continues settling; this does not change top speed.

    Larger (e.g. 4 s): acceleration takes longer after increasing throttle.
    Smaller (e.g. 1 s): reaches close to the requested faster speed sooner.
    Set to 0 to apply faster target speeds immediately.
  */
  speedSettleSeconds: 2,

  /*
    Approximate seconds to complete 95% of slowing toward an unchanged lower speed.
    Separate from how quickly the player changes the requested throttle.

    Larger (e.g. 2 s): keeps the plane traveling faster for longer while slowing down.
    Smaller (e.g. 0.5 s): drops toward the requested slower pace sooner.
    Set to 0 to apply slower target speeds immediately.
  */
  brakeSettleSeconds: 1,

  /*
    Maximum multiplier applied to base speed as the plane gains altitude.
    The boost grows from 1 at minimum altitude to this value at maximum altitude.

    Larger (e.g. 50): high-altitude flight covers the province much faster.
    Smaller (e.g. 10): reduces that high-altitude travel boost.
    Set to 1 to remove the altitude-based boost entirely.
  */
  altitudeSpeedMultiplier: 25,

  /*
    Maximum heading change per second at full steering input from keys or dragging.

    Larger (e.g. 90 degrees/s): the plane changes direction faster and turns in less space.
    Smaller (e.g. 30 degrees/s): completing a turn takes longer and follows a wider arc.
  */
  turnRateDegreesPerSecond: 60,

  /*
    Approximate seconds for the turning rate to complete 95% of a steering adjustment.
    Applies when starting or stopping a turn; turnRateDegreesPerSecond limits turn speed.

    Larger (e.g. 1.5 s): takes longer to build up a turn and continues turning longer on release.
    Smaller (e.g. 0.35 s): responds sooner when steering starts or stops.
    Set to 0 for immediate turning-rate changes.
  */
  turnSettleSeconds: 0.75,

  /*
    Seconds the plane takes to turn around when it reaches the edge of its study area.
    Steering is ignored during the turn; the plane then flies back inside the bounds.
    Also applies at the northern and southern limits of the map in unbounded areas.

    Larger (e.g. 2 s): a slower, wider turn that carries the plane along the edge longer.
    Smaller (e.g. 0.5 s): a sharper turn that returns the plane inside sooner.
    Set to 0 for an immediate turn.
  */
  boundaryTurnSeconds: 1,

  /*
    Sideways mouse-drag distance used to reach full steering input, in pixels.

    Larger (e.g. 280 px): requires a longer drag to make the strongest turn.
    Smaller (e.g. 70 px): reaches full steering with a shorter drag.
    Use dragDeadZonePixels separately to ignore tiny accidental movements.
  */
  dragSteerDistancePixels: 140,

  /*
    Sideways drag distance ignored before steering begins, in pixels.

    Larger (e.g. 12 px): ignores more hand movement before the plane starts turning.
    Smaller (e.g. 3 px): starts steering with a smaller movement, including accidental drags.
  */
  dragDeadZonePixels: 6,

  /*
    Maximum time advanced by one flight update after a slow or stalled frame, in seconds.
    Caps how far the plane can jump when rendering resumes; it is not an FPS target.

    Larger (e.g. 0.2 s): catches up more lost time but can produce a bigger position jump.
    Smaller (e.g. 0.05 s): limits the jump, but more elapsed flight time is discarded.
    Keep above 0.
  */
  maxFrameSeconds: 0.1,
}
