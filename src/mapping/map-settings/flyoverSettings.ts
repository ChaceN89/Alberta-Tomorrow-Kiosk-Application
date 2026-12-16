/**
  File: flyoverSettings.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define flyover flight, camera, transition, and plane display settings.

  Usage:
  - Imported by the flyover hooks, utilities, and components in mapping/flyover.

  Notes:
  - Altitudes are meters above the terrain, speeds are meters per second, and
    angles are degrees. Change the values here to tune the flight.
  - Response values are positive easing rates: higher reacts faster, lower
    feels softer/slower. Duration values work the other way: higher takes longer.
 */

// Altitude above the terrain. Hold S to climb and W to descend between these limits.
// Raising MIN (100 -> 500) keeps flight farther from the ground; lowering MAX
// (100000 -> 50000) limits the highest view. Keep 0 < MIN < MAX, with starting
// altitudes inside that range; altitude-based speed uses their logarithmic ratio.
export const FLYOVER_MIN_ALTITUDE_METERS = 100
export const FLYOVER_MAX_ALTITUDE_METERS = 100000
// 3000 -> 6000 starts higher with a wider view; 1500 starts closer to terrain.
// A module's explicit startAltitude can replace this.
export const FLYOVER_START_ALTITUDE_METERS = 3000
// Direct flight links and the fresh/reset base map's southern spawn use this altitude.
// 40000 -> 60000 starts with a broader overview; 20000 begins closer to Alberta.
export const FLYOVER_LINK_START_ALTITUDE_METERS = 40000

// The plane spawns this far behind the view center, as a share of how far ahead
// the camera looks. At 1 what you were looking at ends up ahead of the plane;
// 0 spawns the plane right at the view center.
// 1 -> 2 starts farther behind the target; 0.5 starts closer to it.
export const FLYOVER_START_BACKUP_SCALE = 1

// Exact plane position for a fresh/reset base map whose camera has not moved.
// The 2D/3D toggle is exempt. Module maps always use their own camera/startup.
// Longitude/latitude are degrees; heading 0 points north toward Alberta.
// More positive longitude moves east, latitude north; heading 90 faces east,
// 180 south, 270 west. These change the spawn, not the normal map opening camera.
export const FLYOVER_BASE_MAP_INITIAL_SPAWN = {
  longitude: -113.5,
  latitude: 47,
  headingDegrees: 0,
} as const

// Extra camera-only relocation before the normal entry at the southern spawn (ms).
// The aircraft stays hidden and stationary until this move finishes.
// 1200 -> 2400 doubles the relocation time; 600 reaches the spawn sooner.
export const FLYOVER_BASE_MAP_RELOCATION_DURATION = 1200

// Climb and descent speed: the larger of a fixed rate and a share of the current
// altitude each second, so high altitudes change as quickly as low ones.
// RATE 220 -> 440 increases the low-altitude minimum; SCALE 0.5 -> 1 increases
// proportional high-altitude climbing. Halving either slows its part of the range;
// the larger of the two rates still wins.
export const FLYOVER_ALTITUDE_CHANGE_RATE = 220 // meters per second
export const FLYOVER_ALTITUDE_CHANGE_SCALE = 0.5 // fraction of altitude per second

// Forward speed. Hold Up or Down to move a throttle between the slowest and
// fastest base speeds; it starts at the default speed.
// Raising MIN (100 -> 200) prevents very slow flight; lowering MAX (4200 -> 3000)
// limits top base speed. Keep 0 < MIN < MAX and MIN <= DEFAULT <= MAX.
// DEFAULT 1400 -> 700 starts slower; 2100 faster. Modules may override this speed.
export const FLYOVER_MIN_SPEED = 100
export const FLYOVER_DEFAULT_SPEED = 1400
export const FLYOVER_MAX_SPEED = 4200
// Share of throttle range per second: 0.6 -> 1.2 traverses it twice as fast;
// 0.3 takes twice as long. Separate responses below smooth the actual speed.
export const FLYOVER_THROTTLE_CHANGE_RATE = 0.6
// Acceleration 1.5 -> 3 reacts sooner; 0.75 eases in more gradually.
export const FLYOVER_SPEED_RESPONSE = 1.5
// Braking 3 -> 6 slows sooner; 1.5 coasts longer toward the target speed.
export const FLYOVER_BRAKE_RESPONSE = 3

// The base speed is multiplied by this much at the maximum altitude, easing from
// 1 (the base speed) at the minimum altitude, so higher flight is faster.
// 25 -> 50 doubles the top-altitude multiplier; 10 reduces it. 1 removes the boost.
export const FLYOVER_ALTITUDE_SPEED_MULTIPLIER = 25

// Steering with A and D, or by dragging the map sideways.
// Turn rate in degrees/second: 60 -> 90 turns tighter; 30 makes wider turns.
export const FLYOVER_TURN_RATE = 60
// 4 -> 8 starts/stops turning more sharply; 2 feels more gradual.
export const FLYOVER_TURN_RESPONSE = 4
// Pixels for full steering: 140 -> 280 needs a larger drag; 70 is more sensitive.
export const FLYOVER_DRAG_STEER_DISTANCE = 140
// Pixels before steering starts: 6 -> 12 ignores more tiny movements; 3 reacts sooner.
export const FLYOVER_DRAG_DEAD_ZONE = 6

// The chase camera that follows the plane.
// 0 looks down, 90 toward the horizon. 80 -> 70 is more top-down; 85 shows more
// horizon/terrain tiles. Keep below 90: placement also uses tan(pitch).
export const FLYOVER_CAMERA_PITCH = 80
// 5 -> 10 follows heading more tightly; 2.5 gives the chase camera more lag.
export const FLYOVER_CAMERA_BEARING_RESPONSE = 5
// Lens limits in degrees. POI visits and held right-click share free look.
// Smaller FOV magnifies, larger widens. ZOOM_IN 8 -> 4 permits closer inspection;
// 16 limits magnification. ZOOM_OUT 100 -> 110 permits a wider view; 80 less.
// Keep 0 < ZOOM_IN <= DEFAULT/POI_FREE_LOOK <= ZOOM_OUT < 180.
export const FLYOVER_FOV_ZOOM_IN = 8
// DEFAULT 37 -> 50 opens wider; 25 opens tighter.
export const FLYOVER_FOV_DEFAULT = 37
export const FLYOVER_FOV_ZOOM_OUT = 100
// POI opening lens: use 50 for a wider initial inspection, 25 for a tighter one.
export const FLYOVER_FOV_POI_FREE_LOOK = FLYOVER_FOV_DEFAULT
// Positive FOV band below ZOOM_OUT: 10 -> 20 reveals the plane earlier as you
// zoom out during a POI visit; 5 confines its reveal to the widest views.
export const FLYOVER_POI_PLANE_REVEAL_FOV_RANGE = 10
// Camera distance from the plane center in model units; fade before crossing it.
// START 3 -> 4 fades earlier; 2 fades closer. END 1.5 -> 2 hides it farther away;
// 1 keeps it visible closer. Keep START > END >= 0 and retest after model resizing.
export const FLYOVER_PLANE_FADE_START_DISTANCE = 3
export const FLYOVER_PLANE_FADE_END_DISTANCE = 1.5
// Degrees per mouse pixel: 0.2 -> 0.4 looks around faster; 0.1 offers finer control.
export const FLYOVER_LOOK_SENSITIVITY = 0.2
// 5 -> 10 follows look/zoom input sooner; 2.5 adds more easing.
export const FLYOVER_LOOK_RESPONSE = 5
// 3.8 -> 7.6 returns to forward view sooner; 1.9 returns more slowly.
export const FLYOVER_LOOK_RETURN_RESPONSE = 3.8
// Zoomed free-look position: 4 -> 8 follows the plane sooner; 2 drifts more softly.
export const FLYOVER_STABILIZED_FOLLOW_RESPONSE = 4
// Degrees per normalized wheel pixel: 0.04 -> 0.08 zooms faster; 0.02 is finer.
export const FLYOVER_WHEEL_SENSITIVITY = 0.04
// Largest simulation step after a stall: 0.1 -> 0.2 catches up farther but risks
// bigger position jumps; 0.05 limits jumps but loses more simulated time.
// Keep > 0; this is not an FPS target.
export const FLYOVER_MAX_FRAME_SECONDS = 0.1

// The camera follows a ground level smoothed from the terrain around the plane,
// so flying over mountains does not make it bounce up and down. The level blends
// the average (0) and the highest point (1) found within the sample radius.
// Radius 2000 -> 4000 considers a wider area, not more sample points;
// 1000 tracks more local terrain. Weight 0.5 -> 1 favors peaks; 0 favors averages.
export const FLYOVER_TERRAIN_SAMPLE_RADIUS = 2000 // meters
export const FLYOVER_TERRAIN_HIGHEST_WEIGHT = 0.5
// 100 -> 200 ms samples less often (less work, slower terrain updates);
// 50 refreshes more often (more work, fresher ground estimates).
export const FLYOVER_TERRAIN_SAMPLE_INTERVAL = 100 // milliseconds between samples
// RISE 2 -> 4 climbs toward sampled peaks sooner; 1 is gentler.
// FALL 0.7 -> 1.4 follows valleys sooner; 0.35 descends more gradually.
export const FLYOVER_TERRAIN_RISE_RESPONSE = 2 // higher values climb over ridges sooner
export const FLYOVER_TERRAIN_FALL_RESPONSE = 0.7 // higher values follow valleys down sooner

// Transitions into and out of flyover mode, in milliseconds.
// ENTER 2100 -> 4200 brings the plane in more slowly; 1050 is quicker.
// EXIT 1000 -> 2000 slows its departure; 500 speeds it up. Reduced motion may skip.
export const FLYOVER_ENTER_DURATION = 2100
export const FLYOVER_EXIT_DURATION = 1000 // the plane leaving the screen

// When flyover ends the map zooms out to this level and tilts to this pitch.
// Zoom 10 -> 11 ends closer; 9 wider. Pitch 60 -> 75 shows more horizon;
// 30 is more overhead. Respect the shared map zoom/pitch limits.
export const FLYOVER_EXIT_ZOOM = 10
export const FLYOVER_EXIT_PITCH = 60
// Exit camera travel: 1600 -> 3200 takes longer; 800 settles sooner.
export const FLYOVER_EXIT_CAMERA_DURATION = 1600

// Selecting a map marker while flying carries the plane toward it. The plane
// climbs on the way, returns to its starting altitude, stops short of the marker,
// and slows to the arrival base speed unless already flying slower.
// Travel 1200 -> 2400 is slower; 600 is snappier.
export const FLYOVER_POI_TRAVEL_DURATION = 1200
// Arrival 500 -> 1000 keeps moving faster; 250 eases into a slower visit.
export const FLYOVER_POI_ARRIVAL_SPEED = 500 // meters per second before altitude scaling
// 0.2 -> 0.4 makes a higher travel arc; 0.1 is shallower. Altitude limits still apply.
export const FLYOVER_POI_PEAK_ALTITUDE_RATIO = 0.2 // peak altitude as a share of the trip distance
// 1 -> 1.5 stops farther back; 0.5 stops closer than the normal centered framing.
export const FLYOVER_POI_ARRIVAL_VIEW_SCALE = 1 // 1 puts the marker at the view center; more stops further back

// How often the map markers regroup while flying, in milliseconds.
// 200 -> 400 reduces layout work but updates clusters less often; 100 is more responsive.
export const FLYOVER_MARKER_UPDATE_INTERVAL = 200

// The plane model. The FBX nose points along +Z, so it is turned to face away.
// Rotation is model alignment, not steering sensitivity; adjust only for model changes.
export const FLYOVER_PLANE_MODEL_ROTATION_DEGREES = { x: 0, y: 180, z: 0 }
// Largest model dimension in scene units: 2.2 -> 3.3 makes it 50% larger;
// 1.1 halves it. Recheck camera proximity fading after changing.
export const FLYOVER_PLANE_SIZE = 2.2

// The view of the plane drawn over the map.
// FOV 35 -> 50 widens the lens (plane appears smaller); 25 magnifies it.
// Positions/targets are [x, y, z] scene units: +x right, +y up, +z toward the
// rear camera. Camera y 3.2 -> 5 gives a higher view; z 9 -> 12 backs away.
// lookAt y 1 -> 2 aims higher; z -3 -> -6 aims farther forward.
// This setup also informs free-look orbit geometry; retest both together.
export const FLYOVER_PLANE_VIEW = {
  fov: 35,
  cameraPosition: [0, 3.2, 9],
  lookAt: [0, 1, -3],
} as const

// Plane motion while flying and during transitions.
// Bank 30 -> 45 rolls farther in turns; 15 is subtler. Pitch 20 -> 30 exaggerates
// climbing/diving; 10 softens it. These are visual angles, not actual flight rates.
export const FLYOVER_PLANE_MAX_BANK = 30 // roll at full steering
export const FLYOVER_PLANE_MAX_PITCH = 20 // nose angle at full climb or descent
// Offset is signed: -2.2 -> -3 starts farther below; -1 starts nearer the center.
export const FLYOVER_PLANE_ENTER_OFFSET = -2.2 // start below the screen; 1 is half the screen height
// 18 -> 30 raises the nose more on entry; 9 reduces the effect.
export const FLYOVER_PLANE_ENTER_PITCH = 18 // nose-up angle while catching up to the camera
// Exit offsets: more-negative X moves farther left; more-positive Y moves higher.
// Example: X -2 -> -3 exits farther left; Y 0.35 -> 0.7 rises more.
export const FLYOVER_PLANE_EXIT_OFFSET_X = -2 // finish left of the screen; 1 is half the screen width
export const FLYOVER_PLANE_EXIT_OFFSET_Y = 0.35
// Signed final turn/roll in degrees: -75 -> -90 turns farther in the same
// direction; -40 -> -20 banks less. Opposite signs reverse the visual direction.
export const FLYOVER_PLANE_EXIT_YAW = -75
export const FLYOVER_PLANE_EXIT_ROLL = -40
// Relative departure size: 0.55 -> 0.8 shrinks less; 0.3 recedes more dramatically.
export const FLYOVER_PLANE_EXIT_SCALE = 0.55
