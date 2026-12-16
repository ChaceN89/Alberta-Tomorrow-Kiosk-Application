/**
  File: poiClusterSettings.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure the screen-space distance used to group nearby map markers.

  Usage:
  - Imported by AlbertaMap and its map settings controls.

  Notes:
  - A radius of zero disables marker clustering.
 */
// Starting screen-space distance in pixels; increase to group more POIs and
// decrease to keep more POIs separate until they are closer together.
// Example: 75 -> 120 groups more broadly; 40 shows more separate markers.
export const DEFAULT_POI_CLUSTER_RADIUS = 75

// Smallest slider value in pixels; 0 disables clustering. Raising it enforces
// a larger minimum grouping distance, while lowering it allows finer control.
// Example: 0 -> 20 prevents users from disabling clustering with the slider.
export const MIN_POI_CLUSTER_RADIUS = 0

// Largest slider value in pixels; raising it allows broader clusters, while
// lowering it limits how far apart POIs can be and still cluster.
// Example: 160 -> 240 allows broader grouping; keep MIN <= DEFAULT <= MAX.
export const MAX_POI_CLUSTER_RADIUS = 160

// Slider increment in pixels; increase for coarser adjustments or decrease
// for finer adjustments to the cluster distance.
// Example: 5 -> 10 needs fewer slider steps; 1 allows pixel-by-pixel tuning.
export const POI_CLUSTER_RADIUS_STEP = 5

// Additional zoom levels applied after a cluster's calculated split zoom.
// Example: 2 -> 3 moves closer after splitting; 0 stops at the split zoom.
// The final zoom is capped by the map's maximum camera zoom.
export const POI_CLUSTER_ZOOM_OVERSHOOT = 2

// Cluster-click camera transition duration in milliseconds; increase for a
// slower transition or decrease for a faster one.
// Example: 800 -> 1600 doubles travel time; 400 halves it, unless reduced motion applies.
export const POI_CLUSTER_ZOOM_DURATION = 800
