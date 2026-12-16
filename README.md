# Alberta Expeditions

A lightweight, bilingual educational app from Alberta Tomorrow. Each module is an
"expedition" with its own mountain on the home page and entries in a field journal.
The app currently includes test expeditions about Alberta foxes, Frank Slide,
residential schools, and geology;
future independent modules can explore land use, energy, climate events, and more.

## Setup

Use **Node.js 22.13+ (22.x) or Node.js 24+**, with npm. Node 22 is selected in
`.nvmrc`; use a maintained Node release. These requirements cover Vite 8 and ESLint 10.
TypeScript 6 is used for compatibility with typescript-eslint's supported range.

```sh
nvm use
npm ci
npm run dev
```

Open the local URL printed by Vite. The example is at
`/expeditions/foxes-of-alberta-test`. The tracked `.env.development` enables development-only
visual testing tools during `npm run dev`; do not put secrets in Vite environment
files because `VITE_` variables are included in client code.
Install the recommended VS Code Prettier and ESLint extensions; the committed
settings enable Prettier formatting on save for all supported file types.

## Commands

| Command                 | Purpose                                   |
| ----------------------- | ----------------------------------------- |
| `npm run dev`           | Start the development server              |
| `npm run build`         | Strict TypeScript check and build `dist/` |
| `npm run preview`       | Preview the production build locally      |
| `npm run lint`          | Run ESLint                                |
| `npm run typecheck`     | Check app and tooling TypeScript projects |
| `npm run check:locales` | Check English/French JSON resource parity |
| `npm run format`        | Format supported files with Prettier      |
| `npm run format:check`  | Check formatting without changing files   |

Commit `package-lock.json`; use `npm ci` for reproducible installs.
`npm run build` runs the locale check before TypeScript and Vite builds.

## Structure

```text
src/
  app/          Entry point, translations setup, routing, and pages
  components/   Shared UI and reusable components used across modules
  journal/      Journal pages, navigation, entry rendering, and context
  save-data/    Expedition progress, Alberta discoveries, tutorial flags, and state hooks
  modules/      Typed registry, shared types, and individual module folders
  module-tools/ Reusable tools (audio-player, quiz-system, media-viewer, flashlight-image-finder, map-info-panel)
  locales/      en/ and fr/ with global, home, journal, development, funfacts, moduleTools, and module.* JSON files
  tutorials/    First-visit and media-player tutorials
  styles/       Global CSS and centralized theme tokens
  assets/       Bundled local assets
```

Import sections use short `//` group headings and blank lines between groups
(for example, React, routing, map libraries, application code, assets, and styles).
Keep the existing import order, especially for styles and startup side effects.
Add individual import notes only when their purpose is not obvious from the name.

React Router owns navigation. The registry supplies home-page metadata and
lazy-loaded activities. Each `/expeditions/<id>` route shows module details;
activities open at `/expeditions/<id>/activity`, and maps open at
`/expeditions/<id>/explore`. Reusable components
belong in `src/components/`; module-specific activities, components, and data
belong in their own `src/modules/<module-id>/` folder. Modules can compose
shared components without sharing activity-specific state or configuration.

Reusable module tools live in `src/module-tools/<tool>/`. A module supplies its own
content (text, files, checkpoint ids) and the tool handles display and interaction:

- **Audio player** (`audio-player/`): `AudioPlayerProvider` wraps the routes so one
  audio element keeps playing across pages, and `AudioPlayerPanel` is the corner
  mp3-style player. Modules render `TrackPlayButton` with a track and optional
  `onStart`/`onEnd` callbacks (for example, to call `completeCheckpoint`). The panel
  opens when audio starts, collapses to a tab that animates while playing, and
  includes volume and playback-speed controls. When another track is playing,
  module tracks can be added to the queue or played immediately. Queued tracks can
  be removed, advanced to with Next, or played automatically when the current
  track ends. Closing during playback asks for confirmation before unloading the
  track and clearing the queue. The fast and slow buttons cycle speeds listed in
  `playbackRates.ts`; their tooltips work with hover and keyboard focus. A
  Full-screen media that ends with an empty queue pauses briefly, then exits by
  shrinking and fading downward; compact audio also closes when it ends. A
  queued track continues playing instead.
  The full-screen player has a small top bar with the media title, an exit
  full-screen button, and a close button; the Up Next panel sits beside the
  controls and resizes with the player. Closing is confirmed when media is
  still queued.
- **Media viewer** (`media-viewer/`): `MediaViewerProvider` wraps the routes and
  `useMediaViewer` opens a message, image, or 3D model in a modal above other dialogs, such
  as the journal. Pass `{ onOpen, origin }` as the second argument: `onOpen`
  grants a checkpoint when content is opened, and `origin` (usually
  `event.currentTarget`) makes the viewer grow out of the clicked element and
  shrink back into it on close. Images open as a photo that tilts in 3D when
  pressed; messages open as a paper note. modules own the localized content and any image assets (see
  [Message media](#message-media)).

Both the media player and media viewer use the same layout inside
`module-tools/`: `components/` for UI, `hooks/` for behavior, `provider/` for the
provider, context, and types, and `utils/` for small helpers. Keep providers to
state and put dialogs and bodies in `components/`.

- **Quiz system** (`quiz-system/`): `Quiz` takes `QuizQuestion[]`, records answers
  through `onQuestionCorrect`, and lets the module render its own finish screen.
  The quiz uses one journal checkpoint; question IDs are separate from checkpoint
  IDs.

Opening a module overview loads its activity code and then runs its optional
module-specific preload hook. Preloads are cancelled when leaving that module.
Only modules that need additional data or media setup need a module preloader;
ordinary JavaScript code-splitting happens for every module through the registry.
The residential-school module currently uses a five-second simulated preload;
replace it with real asset or data loading when those resources exist. The
activity route also has a `Suspense` loading fallback, and the application error
boundary handles rendering or activity-download failures. Unknown page URLs show
a playful 404 with an Alberta fun fact; missing modules or invalid paths beneath
`/expeditions/<id>/` show a module-specific recovery message. English is the initial
language; switching to French updates the entire interface and document language
without resetting the current activity. A page reload resets language and
activity state, but the expedition journal is kept (see below).

### Map loading

Entering the explore routes from elsewhere has a local **Preparing your map**
screen. Base exploration and module exploration share one mounted map through
`ExploreMapExperience`. Client-side navigation between `/explore`,
`/expeditions/:moduleId/explore`, and the activity explore route replaces the
experience, not the MapLibre instance. Transitions close location details, exit
flight, reset POI visibility for the destination, and move to its startup view.
Module startup flight and explicit satellite settings still apply; other shared
map settings are retained. Rapid navigation cancels obsolete camera/startup work.
Leaving explore routes releases the map; browser refresh also recreates it.

Satellite is the default basemap on fresh entry and reset. Modules can set
`map.settings.startup.startSatellite: false` to start in Standard instead,
including when entering from another map. With no explicit override, navigation
between explore routes preserves the current basemap selection.

The map retains recently viewed tiles using a viewport-scaled cache multiplier
of 10 (MapLibre's default is 5), capped at 512 offscreen tiles per source.
These limits live in `mapLoadingSettings.tileCacheZoomLevels` and
`mapLoadingSettings.tileCacheMaxSize`; they are tile
counts, not a total memory limit, and apply to terrain and vector sources too.
Coarser pending tiles can finish loading during zoom-in to improve fallback
coverage. This uses more memory and potentially more network traffic, but does
not preload unseen areas or persist imagery across reloads. New areas, expired
or evicted tiles, and imagery removed by a basemap switch can still need loading.

On initial entry, the map stays mounted
and renders underneath, including the main HUD and POI selector, so those elements
are ready before the loading screen fades. Controls, tutorials, and keyboard
shortcuts stay unavailable until the opening scene is ready. Flight-only UI,
including the mini-map, still appears when plane mode starts. A spinner signals
ongoing loading. The screen fades over 500 ms, followed by a 500 ms pause
before the module arrival animation or direct flight entry begins.

Readiness requires setup, visible initial-view tiles, terrain,
POIs, enabled boundary data, and a rendered boundary wall with its initial loaded
terrain profile. Flight startup also preloads the aircraft overlay, model, and its
texture. A short stable interval and confirming rendered frame precede the fade.
Missing content or a 30-second timeout shows **Retry** and **Back to home**;
retry recreates only the map and preserves saved progress. Later tile streaming
does not reopen the startup screen.

`mapLoadingSettings` configures the timeout, readiness delay,
`revealDurationSeconds` (0.5 s), and `startupMovementDelaySeconds` (0.5 s).
Terrain and hillshade tile requests use Alberta's bounding rectangle plus
`terrainSettings.bufferKm` (200 km), with another
`terrainSettings.extraWestBufferKm` (200 km) westward into BC; tile-edge overlap
is expected. This is not a polygon clip or a camera restriction. Basemap imagery
still streams beyond those bounds, while terrain outside coverage is unavailable.
Only the opening view is prepared, not all of Alberta.
`/explore?flyover=true` uses the same opening camera and Fly Plane action as
`/explore`, automatically launching after loading instead of requiring a click.
Modules retain their overview-to-startup-camera animation after
loading. Newly exposed areas stream during these visible camera transitions.
Direct `/explore?flyover=true` launches and the fresh/reset base map's initial
southern flight spawn share the altitude configured by
`flightTransitionSettings.linkStartAltitudeMeters`.
Manual launches after navigating the map and module flights retain their
3,000 m starting altitude.

### Map settings

[globalMapSettings.ts](src/mapping/map-settings/globalMapSettings.ts) is the
public import point for map configuration. Each topic exports a named settings
object; use Go to Definition to find its values and tuning examples.

```ts
import {
  mapCameraSettings,
  mapLoadingSettings,
} from '@/mapping/map-settings/globalMapSettings'

mapCameraSettings.poiNavigationDurationSeconds
mapLoadingSettings.tileCacheMaxSize
```

Settings are organized by responsibility:

```text
src/mapping/map-settings/
  globalMapSettings.ts
  map/
    cameraSettings.ts           Opening view, zoom/pitch limits, camera travel
    basemapStyleSettings.ts     Background styles, imagery, default selection
    mapLoadingSettings.ts       Startup readiness, reveal timing, tile caching
    terrainSettings.ts          Terrain source, coverage, exaggeration, hillshade
    albertaBoundarySettings.ts  Outline, raised wall, smoothing, visibility
  pois/
    poiClusterSettings.ts       Grouping controls and cluster-click navigation
    flyoverPoiSettings.ts       Cylinders, labels, fading, visit detection
  flyover/
    flightMotionSettings.ts     Altitude limits, speed, throttle, steering
    flightCameraSettings.ts     Chase camera, free look, terrain following
    flightTransitionSettings.ts Spawning, entry/exit, POI travel and arrival
    planeAppearanceSettings.ts  Model, sizing, alignment, visual motion
```

Consumers import groups, basemap helpers, and `BasemapStyleId` through the public
entry point, not individual settings files. If one settings file needs another,
it imports that sibling directly to avoid circular dependencies. These objects
provide static configuration; current user selections remain in React state,
and module-specific startup overrides remain in module definitions.

Time-related settings use seconds with explicit suffixes:

- `DurationSeconds`: animation length, including linear fades.
- `DelaySeconds`: waiting before an action or confirming stable startup readiness.
- `IntervalSeconds`: time between checks.
- `SettleSeconds`: approximate time to complete 95% of an exponential adjustment
  toward an unchanged target, not a guaranteed animation finish time.
- `SmoothingSeconds`: label damping time, which is not the same as a 95% settling time.
- `throttleSweepSeconds`: time to cross the requested throttle range at full input,
  separate from actual acceleration.

Larger timing values take longer; smaller values act sooner. Zero makes supported
animations, settling, and label smoothing immediate; zero delays skip waiting,
and zero update intervals check on each eligible frame/event. Keep the startup
timeout and throttle sweep positive. Negative or non-finite times are invalid.
Reduced-motion behavior is preserved. Timing defaults use readable values with
at most two decimal places. Rounded settling and throttle times stay close to
the original movement, rather than matching the previous response rates exactly.

Browser timers and MapLibre receive milliseconds through helpers in
[mapAnimationFunctions.ts](src/mapping/map-functions/mapAnimationFunctions.ts);
CSS transitions use seconds directly. Distances, angles, speeds, sensitivities,
opacity, and other non-time settings keep their natural units.

### Save data

`src/save-data/expedition-progress/` owns expedition progress types, learner-facing
operations, and the React provider/hook. Persistence is behind the asynchronous
`ExpeditionProgressRepository` interface; the default local-storage repository
keeps the current browser-only behavior.
The provider accepts another repository and a loading fallback, so an account API
adapter can be added later without putting persistence calls in modules or UI.
Developer-only reset, randomize, and progress simulation actions are isolated in
`expedition-progress/development/` and exposed through
`useExpeditionProgressDevTools`; normal app consumers use `useExpeditionProgress`.
Tutorial completion flags are separate under `src/save-data/tutorial-progress/`.

### Alberta discoveries

Mapped modules with remaining activity work can opt into a ten-second return
prompt using `map.settings.activityReminderKey`, localized in their own namespace.
Frank Slide enables this for its quiz. Map completion includes every POI selection,
additional completion checkpoint, and `infoCheckpoints` interaction; all must be
done while at least one non-map module checkpoint remains unfinished.
The reminder waits for map readiness, initial camera/plane preparation and flight
transitions to finish, and closed POI/journal/navigation panels,
points to the activity button, and pulses it (static emphasis for reduced motion).
It appears when map work finishes or on returning to an already-finished map,
without adding saved flags. Map-only modules do not show it.
Dismiss closes it early; its ten-second deadline starts on first display and
does not restart if a panel or transition temporarily hides it.

Shared base-map POIs are registered in
[BasePOISettings.ts](src/mapping/POIs/BasePOISettings.ts), which owns their imports
and list order. Add or remove shared POIs there; individual content remains in
`src/mapping/POIs/poi-points/`. Consumers continue to use
[BasePOIList.ts](src/mapping/POIs/BasePOIList.ts) for the list, ID types, and lookup helpers.

Map-enabled modules must provide `map.settings.baseMapEntry` with coordinates and
optional flight radius, cylinder height, and lens overrides. The map generates
entry POIs from visible registry modules with this metadata, independently of
ordinary base POIs and expedition checkpoints. The **Base map module entry
points** setting defaults on in base exploration and off inside module maps;
reset restores that default. Entry markers are available only in plane mode.
Enabled entries remain selectable outside flight; using their locate button
launches the plane rather than opening their information remotely.
Their cylinders and labels use the same distance fading as every other flight
POI: hidden at 500 km and beyond, fully visible within 200 km, controlled by
`FLYOVER_POI_ENTRY_DISTANCE_METERS` and `FLYOVER_POI_FADE_DISTANCE_METERS`.
Frank Slide's expedition entry shares the slide POI's coordinates. The slide's
archival-photo POI belongs only to its expedition, not the shared base POI list.
Both mapped expeditions keep their shared entry-location POI definition in
`data-pois/*ExpeditionPoiDefinition.ts`, beside `pois.ts`. Residential schools
uses the St. Albert-Youville POI location for its base-map entry.

Entries use each module's icon, the shared flight `module` color, and the title
“{{name}} Expedition” (“Expédition {{name}}” in French). Their map,
selector, and compass names stay blurred until existing expedition progress shows
the module has started; accessible labels and tooltips use an undiscovered label.
Opening entry information shows the description, saved status/checkpoint
progress, and a link to the same module map as the navigation menu. Opening it
does not start the module or create discovery save data; following the map link
starts it through the normal module flow.

Map navigation lists all visible map-enabled modules, not just started ones.
Unstarted modules have blurred names; clicking one enables the entry layer and
selects its expedition target on the current map without moving, starting it, or
opening its information. Started modules retain their direct map links.
The destination dropdown groups Alberta POIs, the current module's POIs (when
present), and Expeditions. Started expeditions precede blurred unstarted ones;
arrow buttons and keyboard cycling follow the same order as the dropdown.
For every module, the developer module panel provides **Set discovered**
(start without navigating, preserving existing progress) and **Set undiscovered**
(remove that module's progress and checkpoints). These use the existing expedition
record, not a separate discovery flag.

The journal always contains a title page and an **Alberta Map** section before
started expeditions. Alberta Map is a journal destination, not a learning module.
Opening a base POI's information panel records a discovery, including when that
place appears inside an expedition or is entered during flight. Selecting a
flight destination alone does not count. Repeated visits preserve the first date.
Opening the journal from a map pauses active flight. Closing it leaves flight
paused until the player resumes.
Closing an encountered flight POI caps the base speed at the POI arrival speed
(500 m/s), preserving slower speeds and applying the usual altitude multiplier.
The throttle is capped too, so releasing a POI does not accelerate the plane.
Ordinary pause/resume keeps the chosen speed.
Flight POI encounters require entry into the cylinder's radius and height
(sea level to its scaled top plus `FLYOVER_POI_HEIGHT_PADDING_METERS`).
The shared height padding defaults to 2,000 m, is added after each POI's height
multiplier, and affects entry and repeat-visit rearming only. Set it to 0 to
disable the buffer. Cylinders, labels, and inside tint keep their visible heights.
Flying above the padded hit zone does not trigger an encounter; descending
through its top does. Swept detection includes vertical movement.
Unvisited base-map flight cylinders use light blue; saved discoveries use deeper
blue. Active targets stay orange, and module completion colors are unchanged.
The flight mini-map and compass fade in and out over 240 ms when shown or hidden,
including during POI visits. Reduced-motion preferences disable the fade.
Flight POI cylinders retract during the exit camera transition, reversing their
entry growth; labels and dotted tethers descend with them. Reduced motion skips
the height transitions.

`src/save-data/alberta-discoveries/` owns the provider, learner hook, and asynchronous
`AlbertaDiscoveryRepository`. Its browser adapter stores
`{ version: 1, visitedPois: { [poiId]: { firstVisitedAt } } }` under
`alberta-tomorrow:alberta-discoveries`. Stable IDs come from `BASE_POI_LIST`; translated
titles, content, media, and totals come from current definitions rather than storage.
Undiscovered journal places show their names and a locked hint; discovered places
reveal their owned POI content and media. Base-map markers show discovery checkmarks;
module markers retain their own checkpoint-based completion rules.

Expedition progress resets leave discoveries intact. The developer **Reset whole
site** action drains queued discovery writes and clears both progress stores.
**Site flags → Reset base map progress** asks for confirmation and clears only
Alberta discoveries and their first-visit dates, keeping expeditions and tutorial flags.
Unavailable storage is reported in the Alberta journal page; discoveries still work
in memory for the current session.

### Expedition journal

Each module declares journal **checkpoints**: ids for main accomplishments or
learning goals. Activities receive `completedCheckpoints`, `completeCheckpoint`,
`unlockCheckpoint`, journal discovery callbacks, and journal-step callbacks through
`ModuleActivityProps` in `src/modules/types.ts`. Nested module components that
only need checkpoint access can use `ModuleCheckpointProps`. Recording a
checkpoint saves it in browser
`localStorage` (key `alberta-tomorrow:expedition-progress`, via the default
local-storage repository) and shows its own toast, so rapid journal
events remain separate instead of overwriting one another. Each expedition also has a
**started** flag (`startedAt`): opening a module's activity starts it, and
recording any checkpoint starts it too, for example from a map or 3D scene via
`useJournal().completeCheckpoint(moduleId, checkpointId)`. Only started
expeditions get a page in the journal. A module's status is derived: no record
is _not started_, started with checkpoints left is _in progress_, and every
checkpoint recorded is _complete_. Home cards and overviews show a mountain that
fills as checkpoints are recorded and gains a flag when the expedition is
complete; **View journal** appears once an expedition is started.

The **Journal** button in the navigation bar and the **View journal** buttons
open the journal modal, which is always 90% of the viewport height. Its first
page is a title page explaining the journal, followed by the permanent **Alberta Map**
discovery page and one page per started
expedition ("Expedition 2 of 3"); the title shows the number of entries. The
arrows and a floating dropdown switch pages. The development menu groups saved
state controls under **Site flags**: **Reset whole site** clears expeditions, Alberta discoveries, and
both tutorial flags before reloading as a first visit, **Reset tutorial flags** clears
both tutorial flags, **Reset journal progress** clears saved expedition progress,
**Start all expeditions** adds every visible expedition to the journal without
recording checkpoints, and **Set all modules complete** records every
checkpoint in each visible module. The two reset actions that clear journal
progress ask for confirmation.

Journal copy lives in each module's locale file under `journal.summary` and
`journal.entries`; generic labels live in `journal.json`. Every localized entry
`id` must match one main checkpoint and its `journal/entries.ts` definition.
The manifest explicitly associates each checkpoint with its `media` and can
configure extra journal discoveries or a module tool. An optional localized
`section` groups consecutive entries under a heading.

Most entries use one checkpoint that an activity completes directly. To combine
several learner actions into one main checkpoint, configure `requiredSteps`,
`requiredDiscoveries`, or both in the entry's `JournalEntryDefinition`. The
checkpoint completes only when all configured steps and discoveries have been
recorded. Put step IDs in `journal/steps.ts` and provide matching localized
`steps` with `id`, `title`, and `summary`. Tracks can refer to those IDs with
`journalSteps.onStart` or `journalSteps.onEnd`; their play controls appear beside
the related steps. Image, message, and model media can use
`journalSteps.onOpen`. A first recorded step or explicit checkpoint unlock
makes the entry visible. Entries without required steps or discoveries keep
direct checkpoint completion; an unlocked entry with no requirements completes
immediately.

Quiz entries can set `stepProgressType: 'quiz'` and use their question IDs as
required steps. Correct answers are saved as the learner advances, the journal
shows an answers-correct count without listing every question as a separate
entry, and the quiz resumes at the first unanswered question.

Use `requiredDiscoveries` for extra hotspot details that should appear as
bullets but should not affect expedition completion. The flashlight finder is
an example of a tool that instead declares each area as required for its entry.
Storage is local only; replace the repository implementation in
`src/save-data/expedition-progress/repository/` to connect a future account-backed
API. The provider consumes the `ExpeditionProgressRepository` interface,
keeping persistence separate from progress rules and React consumers.

The title page UI lives in `src/journal/title-page/`. Add player-facing previews
to `player-journal-assets/PlayerJournalAssetList.tsx` by supplying an id, localized
title and description, preview image, accessible button label, and an `onOpen`
callback. The callback receives the preview button as its origin, so media
viewers can animate from it. `ViewablePlayerJournalAsset` owns the shared preview
card layout; keep asset-specific opening behavior in the title-page asset list.

#### Message media

Keep module-owned message content and any attached images in the module's
`data/` files. Define the message as a `MessageMediaAssetDefinition`; its
`content` uses translation keys and can include images with localized alt-text
keys. Add the same keys to both module locale files. Reuse that definition in
the relevant `journal/entries.ts` `media` array so the journal and activity
present the same source content. Avoid separate journal image/viewer registries:
the entry's `media` array is the association between a checkpoint and its
message, image, model, or track.

### First-visit intro tutorial

First-time visitors get a short tutorial on the home page: a welcome dialog, a
pointer above the expedition cards, a pointer to the Journal button, and a
closing message. It uses a native modal `<dialog>`, so the page behind it can't
be clicked, and **Skip tour** or Escape ends it. Finishing or skipping saves
`alberta-expeditions:intro-tutorial-completed` in `localStorage`
(`src/tutorials/intro-tutorial/introTutorialStorage.ts`). The tutorial only
starts automatically when that flag is missing and the visitor is on the home page.
Steps live in `src/tutorials/intro-tutorial/steps.ts`, anchors are
`data-tutorial` attributes, and the text is in `tutorials.json`. The development
menu's **Tutorials** panel can reset the flag (the tutorial then starts on the
next page load) or restart it immediately.

### Add a module

Modules share an integration contract, not a prescribed activity design. The
registry supplies the home card, overview, route, and journal metadata; each
module decides how learners explore its subject.

#### Module folder organization

Each module has a `module.ts` composition file and a `journal/` folder. Add
activity, data, map POI, loading, and asset folders only as needed:

```text
src/modules/<module-id>/
  module.ts                    # required; assemble settings, activity, and journal data
  journal/
    checkpoints.ts             # required; main checkpoint IDs counted for expedition completion
    entries.ts                 # required; checkpoint-to-media and tool configuration
    steps.ts                   # optional; IDs for multi-step journal entries
  activity-page/               # optional; activity route and module-specific components
  data/                        # optional; typed media, quiz, and settings definitions
  data-pois/                   # optional; module map POIs and their information UI
  loading/                     # optional; activity and media preloading
  assets/                      # optional; local images, audio, video, and other files
```

Keep definitions grouped by responsibility in `data/` (for example,
`images.ts`, `audio.ts`, `videos.ts`, `models.ts`, or `quiz.ts`) and keep local
files in `assets/`. Images may include viewer hotspots; audio and video use the
shared media-player track definition. Module-specific map POIs belong in
`data-pois/`; shared base-map POIs live in `src/mapping/POIs/poi-points/`.
Journal `media` arrays reference these typed definitions rather than maintaining
separate per-media registries.

For example, the current modules are organized like this:

```text
testing-foxes-of-alberta/       module.ts, activity-page/, data/, journal/, loading/, assets/
testing-frank-slide/            module.ts, activity-page/, data-pois/, data/, journal/, loading/
testing-geology/                module.ts, activity-page/, data/, journal/
testing-residential-schools/    module.ts, data-pois/, data/, journal/, loading/
```

The registry IDs intentionally mark these as test expeditions:

| Module folder                  | Registry ID                |
| ------------------------------ | -------------------------- |
| `testing-foxes-of-alberta/`    | `foxes-of-alberta-test`    |
| `testing-frank-slide/`         | `frank-slide-test`         |
| `testing-geology/`             | `geology-test`             |
| `testing-residential-schools/` | `residential-schools-test` |

Registry IDs are also used as route and journal-storage keys. These renamed test
modules start with fresh journal progress; progress stored under their previous
IDs is not migrated.

For modules with an activity page, default-export `activity-page/ActivityPage.tsx`
and load it lazily from `module.ts`. Additional activity components stay under
`activity-page/components/` and use descriptive names such as `ListenSection.tsx`
or `HabitatQuiz.tsx`. Keep shared tools in `src/module-tools/`, module-owned data
in the module's `data/` folders, and journal text in both module locale files.

#### Quiz convention

Every quiz module uses the shared optional `data/quiz.ts` definition shape.
Each question has a stable `id` and `correctOptionId`; question IDs identify
localized quiz content, not journal checkpoints. Keep the localized questions
in both module locale files as a record keyed by question ID. Each question
contains a `prompt`, an `options` record keyed by option ID, `correct` feedback,
and `tryAgain` feedback. Keep the English and French keys aligned.
`buildQuizQuestions` combines the definitions with localized content and checks
that each question and correct-option ID exists before the shared `Quiz`
displays them.

The quiz itself uses one main journal checkpoint: it becomes in progress when
the learner starts and is completed only after every answer is correct. Do not
create a journal checkpoint for every question. Correctly answered question
IDs are saved as required steps so the journal can show partial progress and
the activity can resume unfinished questions.

Use the optional `media` slot on a `QuizQuestion` when a question needs more than
text: it accepts any React content, such as an image, a `TrackPlayButton`, a
video/player component, or a module-specific media UI. The quiz data and
answer-handling format remain consistent while each module chooses which
questions have media and what that media does.

Pass media to `buildQuizQuestions` by question id. For example, an image, audio
track, or video can be attached without changing the shared quiz layout:

```tsx
buildQuizQuestions(quizDefinitions, translatedQuestions, {
  'habitat-image': <img src={habitatImage} alt={t('quiz.imageDescription')} />,
  'animal-call': <TrackPlayButton track={animalCallTrack} />,
  'landscape-video': <TrackPlayButton track={landscapeVideo} />,
})
```

#### Module loading and optional preloading

Each module's `module.ts` supplies a lazy activity component and its loader.
Opening the module overview starts `loadActivityPage`, which imports the activity
code before the learner launches it. The module page keeps a `Suspense` fallback
for loading and error recovery. You do not need a `loading/` folder just to get
code-splitting or the overview loading state.

Add a module-owned preloader only when the module must prepare additional data
or media. Register its callback as the module's optional `preload`. The callback
receives an `AbortSignal` and an `onProgress(percent)` function. It should report
real progress when possible, stop promptly when aborted, and reject on genuine
failures; the shared preload provider handles progress UI, cancellation, retry,
and error notification.

Here is the activity entry shape; its content and interaction are intentionally
module-specific:

```tsx
export default function LandUse({
  moduleId,
  completedCheckpoints,
  completeCheckpoint,
}: ModuleActivityProps) {
  const { t } = useTranslation('landUse')
  const checkpointId = 'land-use-discovery'
  const isComplete = completedCheckpoints.includes(checkpointId)

  return (
    <section aria-labelledby="activity-title" className="max-w-3xl space-y-6">
      <p className="font-semibold text-pine">{t('category')}</p>
      <h1 id="activity-title">{t('title')}</h1>
      <p className="text-lg text-muted">{t('activity.introduction')}</p>

      {isComplete ? (
        <p role="status">{t('activity.completed')}</p>
      ) : (
        <button
          type="button"
          className="button"
          onClick={() => completeCheckpoint(checkpointId)}
        >
          {t('activity.complete')}
        </button>
      )}

      <Link to={`/expeditions/${moduleId}`} className="button-secondary">
        {t('backToOverview')}
      </Link>
    </section>
  )
}
```

The snippet uses `ModuleActivityProps`, `useTranslation`, and `Link` from the
usual React/i18next/router imports. Choose checkpoint ids that are stable after
release: journal progress is stored by module id and checkpoint id in the
browser, so renaming an id can orphan a learner's saved progress.

#### Integration checklist

1. Pick a unique, URL-safe kebab-case module id (for example, `land-use`) and a
   TypeScript/i18next namespace (for example, `landUse`). Create matching
   resources at `src/locales/en/module.landUse.json` and
   `src/locales/fr/module.landUse.json`.
2. Add the namespace to `ModuleTranslationNamespace` in
   `src/modules/types.ts`. Register both JSON imports in `src/app/i18n.ts`, add
   the English resource to `CustomTypeOptions.resources`, add both languages to
   `resources`, and include the namespace in `ns`.
3. If the module has an activity page, implement
   `activity-page/ActivityPage.tsx` as a default-exported component using
   `ModuleActivityProps`. Build links from `moduleId` rather than hardcoding a
   route. Keep module-owned UI and data in the module folder.
4. Define main checkpoint IDs in `journal/checkpoints.ts`, associate each with
   its media in `journal/entries.ts`, and add matching localized `journal.entries`
   to both module locale files. For multi-action entries, define step IDs in
   `journal/steps.ts` and matching localized step copy. Add `journal.summary`
   and the overview/activity copy, including `title`, `description`, `category`,
   `launch`, and `backToOverview`.
5. Assemble settings, activity loading, checkpoints, and journal data in
   `module.ts`; import the definition into `src/modules/registry.ts` and assign
   its unique module ID and visibility.
6. Run `npm run check:locales` and the regular project checks. Home cards,
   module overviews, and expedition routes are generated from the registry.

#### Module visibility

Set `visible: false` on a registry entry to temporarily take a module out of
the app without deleting its code. The derived `visibleModules` list controls
home cards, direct module routes, journal pages and actions, and the development
module-status panel. A hidden module's URLs show the normal module-not-found
recovery UI. Existing journal data is retained in local storage; making the
module visible again restores access to that saved progress.

#### Keep the activity unique

The contract above is deliberately small. A module can be a quiz, archive,
guided listening activity, map, sequence of steps, media experience, or a
combination. Use `Quiz` or the media player from `src/module-tools/` when they
fit; do not make a module behave like a quiz just to match another module.
Keep one-off visuals and interactions inside the module. Promote something to
`src/module-tools/<tool>/` only when it is reusable independently by multiple
modules, with a typed API and its own shared behavior.

Shared panels, buttons, theme tokens, navigation, and journal progress already
have common implementations. Compose those instead of copying their styling or
state logic. The activity's content order, explanatory copy, interaction model,
media, and module-specific components remain free to differ.

### Add or change translations

Keep shared interface text in `global.json`, homepage content in `home.json`,
and fun-fact content in `funfacts.json` inside each language folder under
`src/locales/`. Give every module its own `module.<namespace>.json` file in
both `en/` and `fr/`, and keep matching keys, arrays, and interpolation
placeholders. `npm run check:locales` checks resource file parity, JSON shape,
array lengths, and interpolation placeholders; `npm run build` runs this check
automatically. Use `useTranslation('home')`, `useTranslation('global')`, and
the module's namespace as appropriate. English resources define the TypeScript
translation-key types. Use i18next interpolation rather than concatenating
translated sentences.

To add another language, add its resource file, register it and its language code
in `src/app/i18n.ts`, and add its translated name and option to the language
selector in `src/components/layout/Navbar.tsx`.

### Styling and conventions

Tailwind CSS 4 uses `@tailwindcss/vite` in `vite.config.ts` and
`@import 'tailwindcss'` in `src/styles/global.css`. The CSS `@theme` block
centralizes colours, the system font stack, and spacing. No legacy
`tailwind.config.js`, PostCSS configuration, or `@tailwind` directives are needed.
Add theme values and custom breakpoints in that `@theme` block; the custom
`xs:` variant starts at `24rem` (384px), below Tailwind's default `sm:` at
`40rem` (640px). For example, `xs:grid-cols-2` applies from 384px upward.
Prefer utilities and the small shared component classes. Controls have
touch-friendly targets, visible keyboard focus, and reduced-motion support.

Development tools (the gear menu: breakpoint guides, performance, dark mode, module status,
state previews, tutorials, and resets) live in `src/components/development/`.
They render only when `VITE_ENVIRONMENT=development`, and the browser tab title
is then prefixed with `Dev | `. The variable is read at **build time**, so
change it in the Netlify environment settings and redeploy (clear the build
cache if needed). Set it to anything else, or remove it, for a public production
site. `.env.development` enables the tools for `npm run dev`. The breakpoint
button cycles through off, guides, guides plus the current-breakpoint badge, and
the current-breakpoint badge alone. Guides include vertical lines and a centered,
translucent legend. The reusable `Dropdown` component powers the language
selector and supports keyboard navigation.

The developer menu groups profile and data, site progress, previews, and display
controls into expandable sections. They start closed and their open/closed state
is stored separately from learner data in the current tab's `sessionStorage`.
It survives reloads but is cleared when the tab's browsing session ends. Tabs
opened with an opener may inherit an initial copy; subsequent changes are separate.
If session storage is unavailable, the controls still work until reload.

Developer-only labels, instructions, accessibility text, and sample copy are
plain English in their components, regardless of the site's selected language.
Do not add developer UI copy to the locale files; the existing `development`
resources are retained but no longer used. Module titles in developer panels and
reference content in the hotspot editor also stay English. Shared learner-facing
UI inside previews (loading/error screens, journal messages, and media controls)
still follows the site language so French behavior can be tested.

Developer menus, panels, and counters use their own dark, translucent theme in
`src/components/development/development-tools.css`, independent of the app's
light/dark setting. Application previews keep the real application colors inside
their frame and render outside animated tool panels so their viewport sizing is
not trapped by a transformed ancestor. Their header stays visible while long
preview content scrolls; Escape, the close button, or the backdrop dismisses them.
Journal toast examples cover starting an expedition, recording a checkpoint,
completion, and long titles without changing saved progress. Their journal action
opens the existing journal. **Clear preview toasts** and closing the panel dismiss
only these sample toasts, never real application notifications.

The **Performance** menu button shows a counter across application routes
and app-managed overlays, independently of the breakpoint display. It reports
animation-frame callback rate (FPS), average and worst frame intervals, and the
number of intervals over 50 ms in a rolling one-second window of completed samples.
Long intervals are included in full, even if they began before the window.
The display updates at most four times per second; all sampling stops when the
counter is off. Hidden tabs pause sampling and clear the window before resuming.
Its non-interactive overlay stays above application previews.
The meter skips backdrop blur to avoid adding that compositing work to every frame.
Only its close button captures clicks or touch. The developer-menu Performance
button cycles off, bottom right, bottom middle, bottom left, left middle, top left,
top middle, top right, and right middle, then back to off. Top right leaves room for the gear;
on narrow screens, top left/middle sit below it to keep both sets of controls
reachable. Position stays selected across client-side navigation while enabled.
Values estimate browser callback cadence, not GPU-presented frames or MapLibre
render frequency, and a high-refresh display can legitimately exceed 60 FPS.
The counter starts off, remains enabled across client-side navigation, and resets
to off on a full page reload. Use the browser Performance profiler to investigate
the cause of a slowdown; the overlay only helps identify when it happens.

#### Source file headers

Add a short header to each hand-written source file. Keep the description,
usage, and notes brief. While the app foundation is being organized, set the
updated date to the created date. Later, change the single updated date for
meaningful changes; do not maintain a running list of update entries.

```tsx
/**
  File: FileName.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Oct 23, 2026

  Description:
  - Briefly state the file's purpose.

  Usage:
  - Briefly state where or how it is used.

  Notes:
  - Add a short note when useful; otherwise write None.
 */
```

Use strict TypeScript, same-line opening braces, and Prettier formatting. Do not
put headers in JSON or generated files.

## Verification

```sh
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run preview
```

There is no automated test framework yet. Before adding a module, manually check:

- Home cards and navigation at desktop and tablet sizes.
- Both languages on home, in the activity, and on the not-found page.
- Incorrect and correct answers, reset, return home, and browser back/forward.
- Direct loading and refreshing `/expeditions/foxes-of-alberta-test`,
  `/expeditions/foxes-of-alberta-test/activity`, and
  `/expeditions/foxes-of-alberta-test/explore`.
- Unknown URLs and module IDs, such as `/missing` and `/expeditions/missing`.
- Keyboard navigation, focus visibility, and the skip-to-content link.
- Loading feedback with a delayed activity request, and error recovery with a
  failed activity request (browser developer tools can simulate these).

## Deployment

Build with `npm ci && npm run build` and serve `dist/` from the site root using a
static host. **Configure an SPA fallback:** requests that do not match static
files must serve `index.html` with a successful response, so direct navigation to
`/expeditions/foxes-of-alberta-test/activity` works. For example, an nginx location can use
`try_files $uri $uri/ /index.html;`. Keep real asset requests working normally.
Vite's development/preview servers provide the fallback locally; `npm run preview`
is not a production server.

This foundation intentionally has no authentication, backend, analytics, 3D
engine, Electron, or offline/PWA support. The only persistence is the
browser-local expedition journal.
