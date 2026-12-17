/*
  File: mapLoadingSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure startup readiness, reveal timing, and ongoing tile-cache retention.

  Usage:
  - Access through mapping/map-settings/globalMapSettings.

  Notes:
  - Static defaults; runtime selections remain in React state.
 */
export const mapLoadingSettings = {
  /*
    Maximum startup wait before showing the map loading failure and Retry option.
    Measured in seconds; this does not change download speed.

    Larger (e.g. 60 s): gives a slow connection up to a minute to finish loading.
    Smaller (e.g. 15 s): offers Retry after 15 seconds, but may interrupt a slow load.
    Keep above 0; this is a failure deadline, not a way to disable the timeout.
  */
  startupTimeoutSeconds: 30,

  /*
    Seconds the map must stay ready before the loading screen starts revealing it.
    This short waiting period helps avoid showing a scene that is still changing.

    Larger (e.g. 0.7 s): waits longer to confirm readiness before revealing the map.
    Smaller (e.g. 0.15 s): reveals sooner, with less time to catch late loading changes.
    Set to 0 to skip this waiting period; the confirming rendered frame is still required.
  */
  startupReadyDelaySeconds: 0.35,

  /*
    Time for the loading cover to fade away and reveal the map, in seconds.

    Larger (e.g. 1 s): reveals the map gradually over one second.
    Smaller (e.g. 0.25 s): makes the map fully visible in a quarter of a second.
    Set to 0 to reveal without a fade.
  */
  revealDurationSeconds: 0.5,

  /*
    Pause in seconds after the reveal, before enabling interaction or startup movement.
    Gives the player a moment to see the map before it begins moving.

    Larger (e.g. 1 s): holds the revealed view still for another second.
    Smaller (e.g. 0.25 s): allows interaction and startup movement sooner.
    Set to 0 for no additional pause.
    This pause adds to the total time the player waits to use the map.
  */
  startupMovementDelaySeconds: 0.5,

  /*
    How much visited map imagery and terrain can stay cached after leaving the view.
    Despite the name, this is a viewport multiplier, not a count of zoom levels to preload.
    Capacity per source = min(approximate viewport tile count * multiplier, cap).

    Larger (e.g. 20): with 20 viewport tiles, allows 400 cached tiles before the cap.
    Smaller (e.g. 5): with the same viewport, allows 100, using less memory but
    potentially downloading tiles again sooner when looking back.
    Only retains visited tiles in memory; does not load unseen areas or survive reloads.
    A bigger cache also keeps the blurrier low-zoom parent tiles MapLibre draws while
    sharper tiles are still loading, so revisited areas show less white while zooming.
    Each cached satellite tile is roughly 0.25 MB of video memory and each terrain tile
    roughly 1 MB, so raise this together with tileCacheMaxSize in small steps.
  */
  tileCacheZoomLevels: 40,

  /*
    Upper limit on the number of offscreen tiles retained for each map source.
    Counts tiles, not megabytes, and is not a memory budget for the whole application.

    Larger (e.g. 1024): can retain more visited tiles, reducing reloads when looking back.
    Smaller (e.g. 128): caps retention sooner, using less memory but risking more reloads.
    Raising this only helps when the tileCacheZoomLevels allowance would exceed the cap.
    At 1024 a heavily explored session can hold a few hundred megabytes per source;
    lower it first if a school device runs short of memory.
  */
  tileCacheMaxSize: 1024,
}
