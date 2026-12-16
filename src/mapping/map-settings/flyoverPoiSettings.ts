/**
  File: flyoverPoiSettings.ts | Author: Chace Nielson
  Date Created: Nov 9, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure flight POI cylinders, distance fading, and repeat visits.

  Usage:
  - Shared by flight POI rendering and entry detection.

  Notes:
  - POIs may multiply the shared radius and height; entry uses the finite volume.
  - Settings apply only during flyover; normal map markers are unchanged.
  - Cylinder bottoms share sea level (0 m), regardless of local terrain.
 */
// Horizontal entry radius in meters; flight must also be within the cylinder height.
// Each POI can scale this with flyoverRadiusMultiplier (default 1; 0.5 halves it).
// Rendering, entry detection, repeat visits, and the inside tint share this radius.
// 2000 -> 4000 makes visits easier to trigger; 1000 requires a closer pass.
export const FLYOVER_POI_RADIUS_METERS = 2000

// Cylinder top elevation in meters above sea level. Cylinders grow from 0 m
// during plane entry. Each POI can scale this with flyoverCylinderHeightMultiplier.
// 6000 -> 10000 makes taller columns and permits higher-altitude visits;
// 3000 shortens them. This is sea-level elevation, not height above local ground.
export const FLYOVER_POI_HEIGHT_METERS = 6000

// Extra entry height above the scaled cylinder top (m); does not change visuals.
// Shared by entry detection and repeat-visit rearming; 0 disables the buffer.
// 2000 -> 4000 permits visits farther above the visible top; 1000 is stricter.
export const FLYOVER_POI_HEIGHT_PADDING_METERS = 2000

// Marker height above the cylinder top, in meters; positive places it above.
// This fixed offset is shared by all POIs, regardless of their cylinder height scale.
// Markers rise from local terrain to this final elevation during plane entry.
// 200 -> 500 leaves more space over the cylinder; 0 aligns with its top.
export const FLYOVER_POI_HEIGHT_ABOVE_CYLINDER_METERS = 200

// Screen-space separation starts after cylinder growth finishes; POIs stay fixed.
// Gap 3 -> 8 leaves more space between labels; 1 packs them more tightly.
export const FLYOVER_POI_LABEL_GAP_PIXELS = 3
// Horizontal/lift limits in pixels: larger values resolve more overlaps but move
// labels farther from their POIs; smaller values keep labels closer to their anchors.
// Example: offset 50 -> 100 allows more sideways movement; lift 80 -> 40 less upward.
export const FLYOVER_POI_LABEL_MAX_OFFSET_PIXELS = 50
export const FLYOVER_POI_LABEL_MAX_LIFT_PIXELS = 80
// Smooth damping time (ms); reduced motion applies offsets instantly.
// 650 -> 1000 drifts more slowly; 300 settles into a new layout sooner.
export const FLYOVER_POI_LABEL_MOVE_DURATION_MS = 650
// Top-edge inset: 8 -> 20 leaves more breathing room; 4 hugs the edge.
export const FLYOVER_POI_LABEL_TOP_PADDING_PIXELS = 8
// Only pull labels just above the viewport onto its top edge; fade over this band.
// Pull 120 -> 200 keeps farther-offscreen anchors represented; 60 hides them sooner.
export const FLYOVER_POI_LABEL_TOP_PULL_PIXELS = 120
// Fade band must be > 0. 60 -> 120 spreads fading across more pixels;
// 30 makes the transition sharper. Keep it <= TOP_PULL to reach full opacity
// by the time the anchor returns to the viewport.
export const FLYOVER_POI_LABEL_TOP_FADE_PIXELS = 60

// Continuous time outside a visited cylinder before it can trigger again (ms).
// Returning inside before this delay finishes restarts the outside timer.
// 1000 -> 3000 discourages immediate repeat popups; 500 permits quicker revisits.
export const FLYOVER_POI_REARM_DELAY_MS = 1000

// Horizontal distance from the plane at which markers and cylinders disappear (m).
// Must be greater than FADE_DISTANCE_METERS; this does not change the entry radius.
// 500000 -> 700000 shows distant POIs sooner; 300000 reduces distant clutter.
export const FLYOVER_POI_ENTRY_DISTANCE_METERS = 500000 // 500 km

// Horizontal distance within which markers reach full opacity (m).
// Between this and ENTRY_DISTANCE_METERS, visibility fades linearly to zero.
// Cylinders use the same fade, multiplied by CYLINDER_OPACITY.
// 200000 -> 300000 makes more distant POIs fully visible; 100000 keeps them faint
// until closer. Keep 0 <= FADE_DISTANCE < ENTRY_DISTANCE.
export const FLYOVER_POI_FADE_DISTANCE_METERS = 200000 // 200 km

// Time for a full opacity transition (ms). POIs start fully visible and fade
// toward their distance-based opacity while their heights animate into place.
// Height animation matches plane entry; reduced motion skips both animations.
// 600 -> 1200 fades more gently; 300 reacts faster to distance changes.
export const FLYOVER_POI_FADE_DURATION_MS = 600

// Maximum cylinder surface opacity: 0 is invisible, 1 is opaque.
// Closed, double-sided surfaces remain visible from inside and outside.
// 0.25 -> 0.5 emphasizes columns but obscures more map; 0.1 is subtler.
export const FLYOVER_POI_CYLINDER_OPACITY = 0.25

// Black top rim and camera-facing side edges; follows the POI's distance fade.
// false removes outlines. Opacity 0.7 -> 1 strengthens them; 0.3 softens them (0..1).
export const FLYOVER_POI_CYLINDER_OUTLINE_ENABLED = true
export const FLYOVER_POI_CYLINDER_OUTLINE_OPACITY = 0.7

// Screen tint opacity while the plane is within a cylinder's radius and height.
// Uses that POI's color; 0 disables the tint, 1 completely covers the map/plane.
// The tint does not block controls; it follows the visible cylinder, not entry padding.
// 0.12 -> 0.25 strengthens the visit cue; 0.05 leaves the map less tinted.
export const FLYOVER_POI_INSIDE_TINT_OPACITY = 0.12

// Cylinder and inside-tint colors; marker selection colors are configured separately.
// Change hex colors for contrast, not behavior; preserve distinct visit states.
export const FLYOVER_POI_COLORS = {
  active: '#ea580c', // Orange selected destination, ahead of completion colors.
  base: '#2563eb', // Visited base-map POIs.
  baseUnvisited: '#93c5fd', // Undiscovered base-map POIs.
  module: '#afb9c9', // Module entry points and incomplete expedition POIs.
  complete: '#16a34a', // Completed expedition POIs.
} as const
