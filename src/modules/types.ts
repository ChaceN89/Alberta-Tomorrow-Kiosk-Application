/**
  File: types.ts | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Define module metadata, launch settings, map POIs, and activity contracts.

  Usage:
  - Module support files are imported by module flows.

  Notes:
  - None.
 */

// React
import type { ComponentType, LazyExoticComponent } from 'react'

// Localization
import type { ParseKeys } from 'i18next'

// Application code
import type {
  ImageViewerContent,
  ImageViewerHotspot,
  MessageViewerContent,
  ModelViewerContent,
} from '@/module-tools/media-viewer/provider/types'
import type { MediaTrack } from '@/module-tools/media-player/provider/types'
import type { ModuleIconComponent } from '@/components/icons/module-icons/types'
import type { PoiIconCategory } from '@/components/icons/poi-icons/types'
import type { QuizDefinition } from '@/module-tools/quiz-system/quizDefinition'
import type { ModuleObjectives } from '@/objectives/types'
import type { StudyArea } from '@/mapping/study-areas/types'

export type ModuleTranslationNamespace =
  'testing' | 'testingOrdered' | 'testingThree'

export type MapPoiTranslationNamespace = 'mapping' | ModuleTranslationNamespace

export type MapPoiView = {
  center: [number, number]
  zoom: number
  pitch: number
  bearing: number
}

export type MapPoiInfoContentProps = {
  onInteraction?: (interactionId: string) => void
}

export type MapPoiDefinition = {
  id: string
  coordinates: [number, number]
  titleKey: ParseKeys<MapPoiTranslationNamespace>
  iconCategory: PoiIconCategory
  flyoverRadiusMultiplier?: number // Positive scale of the shared flight radius; defaults to 1.
  flyoverCylinderHeightMultiplier?: number // Positive cylinder height scale; defaults to 1.
  flyoverPoiFov?: number // Initial POI lens in degrees; defaults to the shared POI FOV and clamps to flight limits.
  titleNamespace?: MapPoiTranslationNamespace
  view?: MapPoiView
  infoContent: ComponentType<MapPoiInfoContentProps>
}

export type ModuleInfo = {
  icon: ModuleIconComponent
  translationNamespace: ModuleTranslationNamespace
  titleKey: 'title'
  descriptionKey: 'description'
  estimatedMinutes: number
}

export type ModuleSettings = ModuleInfo & {
  journalImage: string
}

export type ModuleCheckpointProps = {
  reachedCheckpoints: readonly string[]
  reachCheckpoint: (checkpointId: string) => void
  isCheckpointReached: (checkpointId: string) => boolean
  unlockEntry: (entryId: string) => void
}

export type ModuleActivityProps = ModuleCheckpointProps & {
  moduleId: string
}

export type ModuleActivityComponent = ComponentType<ModuleActivityProps>

export type ModuleFieldworkProps = ModuleCheckpointProps & {
  moduleId: string
  fieldworkId: string
}

// A game-like experience that runs outside the normal site layout, with its own HUD.
export type FieldworkDefinition = {
  id: string
  titleKey: string
  descriptionKey?: string
  requiresCheckpoints?: readonly string[] // Checkpoints that must be reached before this session opens.
  completionCheckpointId?: string // Reached when the session is done; it counts toward the fieldwork progress.
  page: LazyExoticComponent<ComponentType<ModuleFieldworkProps>>
}

// Checkpoints a module requires before its map or activity page opens. Omit a key to leave it open.
export type ModuleRequirements = {
  explore?: readonly string[]
  activity?: readonly string[]
}

export type ModuleActivityLoader = () => Promise<{
  default: ModuleActivityComponent
}>

export type ModulePreloadContext = {
  signal: AbortSignal
  onProgress: (progress: number) => void
}

export type ModulePreloader = (context: ModulePreloadContext) => Promise<void>

export type TrackMediaAssetDefinition = {
  type: 'track'
  track: MediaTrack
  checkpoints?: {
    onStart?: string // Checkpoint reached when playback starts.
    onEnd?: string // Checkpoint reached when playback finishes.
  }
}

export type ViewerCheckpoints = {
  onOpen?: string // Checkpoint reached when the viewer opens.
}

export type ImageMediaAssetDefinition = {
  type: 'image'
  src: string
  alt?: string
  viewer?: Omit<ImageViewerContent, 'src' | 'hotspots'>
  hotspots: readonly ImageViewerHotspot[]
  thumbnail?: string
  checkpoints?: ViewerCheckpoints
}

export type MessageMediaAssetDefinition = {
  type: 'message'
  content: MessageViewerContent
  thumbnail?: string
  checkpoints?: ViewerCheckpoints
}

export type ModelMediaAssetDefinition = {
  type: 'model'
  content: ModelViewerContent
  thumbnail?: string
  checkpoints?: ViewerCheckpoints
}

export type MediaAssetDefinition =
  | TrackMediaAssetDefinition
  | ImageMediaAssetDefinition
  | MessageMediaAssetDefinition
  | ModelMediaAssetDefinition

// A journal entry groups the media and checkpoints a learner finds together.
export type JournalEntryDefinition = {
  media: readonly MediaAssetDefinition[]
  requiredCheckpoints: readonly string[] // Every one must be reached to complete the entry.
  stepProgressType?: 'quiz'
  tool?: {
    type: 'flashlightImageFinder'
    instructions: string
    targetLabels: Readonly<Record<string, string>>
  }
}

// A hotspot checkpoint shown in an entry; it is optional unless listed in requiredCheckpoints.
export type JournalDiscoveryDefinition = {
  id: string
  description: string
}

export type ModuleMapPoi = MapPoiDefinition & {
  poiSelectedCheckpointId?: string // Omit for informational POIs with no exploration checkpoint.
  additionalCompletionCheckpoints?: readonly string[]
  infoCheckpoints?: Readonly<Record<string, string>> // Maps a POI interaction id to the checkpoint it reaches.
}

export type ModuleMapStartup = {
  view: MapPoiView
  startFlyover?: boolean
  startSpeed?: number // base speed in meters per second, before altitude scaling
  startSatellite?: boolean // Defaults to satellite; false selects Standard. Reset restores this choice.
}

export type ModuleMapSettings = {
  baseMapEntry: Pick<
    MapPoiDefinition,
    | 'coordinates'
    | 'flyoverRadiusMultiplier'
    | 'flyoverCylinderHeightMultiplier'
    | 'flyoverPoiFov'
  >
}

// The name and short blurb a launcher card shows for a part of the expedition.
export type ModuleSectionInfo = {
  titleKey: string
  descriptionKey: string
}

// Activity naming plus the checkpoints that count toward its progress.
export type ModuleActivityInfo = ModuleSectionInfo & {
  progressCheckpoints?: readonly string[]
}

export type ModuleCheckpointAction = {
  section: 'map' | 'activity' | 'fieldwork' | 'quiz'
  instructionKey: string
}

export type ModuleMap = {
  settings: ModuleMapSettings
  studyAreas: readonly [StudyArea, ...StudyArea[]] // The first is where the map opens.
  pois: readonly ModuleMapPoi[]
  info?: ModuleSectionInfo // Names the map on the launcher; omit to use the generic label.
}

export interface LearningModule {
  visible: boolean
  id: string
  icon: ModuleInfo['icon']
  translationNamespace: ModuleInfo['translationNamespace']
  titleKey: ModuleInfo['titleKey']
  descriptionKey: ModuleInfo['descriptionKey']
  estimatedMinutes: ModuleInfo['estimatedMinutes']
  journalImage: ModuleSettings['journalImage']
  // section for journal entry initia limge here - descriptionIMg can get set
  checkpoints: readonly string[] // Every checkpoint id this module accepts, required or optional.
  checkpointActions?: Readonly<Record<string, ModuleCheckpointAction>> // Learner-facing instructions for locked requirements.
  map?: ModuleMap
  activityPage?: LazyExoticComponent<ModuleActivityComponent>
  activityInfo?: ModuleActivityInfo // Names the activity on the launcher; give every activity a name.
  journalEntries: Readonly<Record<string, JournalEntryDefinition>> // Keyed by entry id; the expedition completes when all entries do.
  objectives?: ModuleObjectives // Guidance layered over the journal; omit for open-ended modules.
  quizzes?: readonly QuizDefinition[] // A single quiz opens directly; several show a list.
  fieldwork?: readonly FieldworkDefinition[] // Game-like sessions; a single one opens directly.
  requirements?: ModuleRequirements // Checkpoints needed before the map or activity opens; quizzes and fieldwork carry their own.
  loadActivityPage?: ModuleActivityLoader
  preload?: ModulePreloader
}

export type ModuleDefinition = Omit<LearningModule, 'id' | 'visible'>
