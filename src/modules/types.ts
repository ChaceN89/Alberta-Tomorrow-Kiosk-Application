/**
  File: types.ts | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 16, 2026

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

export type ModuleTranslationNamespace =
  'frankSlide' | 'geology' | 'residentialSchool' | 'wildlifeFinder'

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

export type ModuleStartDestination = 'activity' | 'environment' | 'map'

export type ModuleInfo = {
  icon: ModuleIconComponent
  translationNamespace: ModuleTranslationNamespace
  titleKey: 'title'
  descriptionKey: 'description'
  estimatedMinutes: number
}

export type ModuleSettings = ModuleInfo & {
  startDestination: ModuleStartDestination
  journalImage: string
}

export type ModuleCheckpointProps = {
  completedCheckpoints: readonly string[]
  completeCheckpoint: (checkpointId: string) => void
}

export type ModuleJournalDiscoveryProps = {
  recordJournalDiscovery: (discoveryId: string) => void
}

export type ModuleActivityProps = ModuleCheckpointProps &
  ModuleJournalDiscoveryProps & {
    moduleId: string
    unlockCheckpoint: (checkpointId: string) => void
    isJournalDiscoveryComplete: (discoveryId: string) => boolean
    recordJournalEntryStep: (stepId: string) => void
    isJournalEntryStepComplete: (stepId: string) => boolean
  }

export type ModuleActivityComponent = ComponentType<ModuleActivityProps>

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
  journalSteps?: {
    onStart?: string
    onEnd?: string
  }
}

export type ViewerJournalSteps = {
  onOpen?: string
}

export type ImageMediaAssetDefinition = {
  type: 'image'
  src: string
  alt?: string
  viewer?: Omit<ImageViewerContent, 'src' | 'hotspots'>
  hotspots: readonly ImageViewerHotspot[]
  thumbnail?: string
  journalSteps?: ViewerJournalSteps
}

export type MessageMediaAssetDefinition = {
  type: 'message'
  content: MessageViewerContent
  thumbnail?: string
  journalSteps?: ViewerJournalSteps
}

export type ModelMediaAssetDefinition = {
  type: 'model'
  content: ModelViewerContent
  thumbnail?: string
  journalSteps?: ViewerJournalSteps
}

export type MediaAssetDefinition =
  | TrackMediaAssetDefinition
  | ImageMediaAssetDefinition
  | MessageMediaAssetDefinition
  | ModelMediaAssetDefinition

export type JournalEntryDefinition = {
  media: readonly MediaAssetDefinition[]
  requiredDiscoveries?: readonly string[]
  requiredSteps?: readonly string[]
  stepProgressType?: 'quiz'
  tool?: {
    type: 'flashlightImageFinder'
    instructions: string
    targetLabels: Readonly<Record<string, string>>
  }
}

export type JournalDiscoveryDefinition = {
  id: string
  description: string
}

export type ModuleMapPoi = MapPoiDefinition & {
  poiSelectedCheckpointId?: string // Omit for informational POIs with no exploration checkpoint.
  additionalCompletionCheckpoints?: readonly string[]
  infoCheckpoints?: Readonly<Record<string, string>>
  infoJournalSteps?: Readonly<Record<string, string>>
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
  defaultPoisVisible?: boolean
  modulePoisVisible?: boolean
  activityMapLinkPlacement?: 'outsideActivity' | 'insideActivity'
  activityReminderKey?: ParseKeys<ModuleTranslationNamespace>
  startup?: ModuleMapStartup
}

export type ModuleMap = {
  settings: ModuleMapSettings
  pois: readonly ModuleMapPoi[]
}

export interface LearningModule {
  visible: boolean
  id: string
  icon: ModuleInfo['icon']
  translationNamespace: ModuleInfo['translationNamespace']
  titleKey: ModuleInfo['titleKey']
  descriptionKey: ModuleInfo['descriptionKey']
  estimatedMinutes: ModuleInfo['estimatedMinutes']
  startDestination: ModuleSettings['startDestination']
  journalImage: ModuleSettings['journalImage']
  // section for journal entry initia limge here - descriptionIMg can get set
  checkpoints: readonly string[]
  map?: ModuleMap
  activityPage?: LazyExoticComponent<ModuleActivityComponent>
  journalEntries: Readonly<Record<string, JournalEntryDefinition>>
  loadActivityPage?: ModuleActivityLoader
  preload?: ModulePreloader
}

export type ModuleDefinition = Omit<LearningModule, 'id' | 'visible'>
