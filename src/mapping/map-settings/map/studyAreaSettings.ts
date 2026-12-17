/**
  File: studyAreaSettings.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Hold the settings that shape how study area bounds behave and look.

  Usage:
  - Imported by the study area bounds helpers and the edge line component.

  Notes:
  - A study area's bounds are its visible edge; the camera and plane may roam past it by the padding.
 */
export const studyAreaSettings = {
  /*
    Extra roaming room for the plane beyond the drawn edge, as a fraction of the area's
    width and height. Applied on every side; the plane turns around at this limit.

    Larger (e.g. 0.8): the plane can travel far past the edge before turning back.
    Smaller (e.g. 0.1): the plane turns back soon after crossing the line.
    Set to 0 to turn the plane exactly at the drawn edge.
  */
  planePaddingFraction: 0.4,

  /*
    Smallest roaming room for the plane beyond the edge, in degrees, so very small areas
    still feel open.

    Larger (e.g. 0.5): small areas get a wider margin.
    Smaller (e.g. 0.05): small areas feel tighter.
  */
  planeMinPaddingDegrees: 0.1,

  /*
    Extra room for the camera beyond the drawn edge, as a fraction of the area's width and
    height. The camera never has less room than the plane.

    Larger (e.g. 1.5): the player can pan well past the edge.
    Smaller (e.g. 0.5): the camera stays closer to the area.
  */
  cameraPaddingFraction: 0.75,

  /*
    Extra camera room in screen widths and heights, measured when the camera arrives in an
    area. Keeps the whole arrival view inside the limit on any screen size, so the camera
    is never pushed after it lands.

    Larger (e.g. 1.5): more room on large screens.
    Smaller (e.g. 0.5): tighter, but the arrival view may be pushed on large screens.
    Keep at 0.5 or more so a view centered on the edge still fits.
  */
  cameraViewportPadding: 1,

  // Colours of the edge line; light with a dark casing so it reads on any basemap.
  edgeLineColor: '#fbbf24',
  edgeCasingColor: '#172e29',
  wallHeightMeters: 5_000,
  wallThicknessFraction: 0.004,
  wallMinThicknessDegrees: 0.002,
  wallOpacity: 0.18,
}
