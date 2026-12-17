/*
  File: globalMapSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Expose grouped map settings and basemap helpers through one public entry point.

  Usage:
  - Import named settings groups, basemap helpers, and types from this file.

  Notes:
  - Static defaults; runtime selections remain in React state.
  - Consumers import here. Settings dependencies import sibling files directly
    to avoid circular dependencies.
 */
export { mapCameraSettings } from './map/cameraSettings'
export {
  basemapStyleSettings,
  getBasemapStyle,
  getStartupBasemapStyleId,
  type BasemapStyleId,
} from './map/basemapStyleSettings'
export { mapLoadingSettings } from './map/mapLoadingSettings'
export { terrainSettings } from './map/terrainSettings'
export { albertaBoundarySettings } from './map/albertaBoundarySettings'
export { studyAreaSettings } from './map/studyAreaSettings'

export { poiClusterSettings } from './pois/poiClusterSettings'
export { flyoverPoiSettings } from './pois/flyoverPoiSettings'

export { flightMotionSettings } from './flyover/flightMotionSettings'
export { flightCameraSettings } from './flyover/flightCameraSettings'
export { flightTransitionSettings } from './flyover/flightTransitionSettings'
export { planeAppearanceSettings } from './flyover/planeAppearanceSettings'
