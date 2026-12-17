/**
  File: ExploreMapExperience.tsx | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Keep one Alberta map mounted while base and module experiences change.

  Usage:
  - Rendered by all valid explore routes.

  Notes:
  - Module POI descriptions are supplied by each module's POI content components.
 */

// React
import { useEffect, useMemo } from 'react'

// Routing
import { useSearchParams } from 'react-router-dom'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { useModuleObjectiveGuide } from '@/objectives'
import { ObjectiveGuideContext } from '@/objectives/ObjectiveGuideContext'
import { useMapSettings } from '@/save-data/map-settings'
import { useReportDestination } from '@/save-data/expedition-session'
import type { LearningModule } from '@/modules/types'
import type { MapPoi } from './components/MapPoiMarker'
import { AlbertaMap } from './AlbertaMap'
import { MapActionControls } from './components/MapActionControls'
import { ExploreMapNavBar } from './components/ExploreMapNavBar'
import { ModuleTitleBar } from './components/ModuleTitleBar'
import { MapHotspotLayer } from './hotspots/MapHotspotLayer'
import { MapObjectLayer } from './objects/MapObjectLayer'
import { LayerInspector } from './layers/LayerInspector'
import { MapLayerRenderer } from './layers/MapLayerRenderer'
import { MapLayersContext } from './layers/MapLayersContext'
import { useMapLayersState } from './layers/useMapLayersState'
import { StudyAreaContext } from './study-areas/StudyAreaContext'
import { getStudyAreaStartup } from './study-areas/studyAreaStartup'
import { useStudyAreas } from './study-areas/useStudyAreas'

type ExploreMapExperienceProps = {
  module?: LearningModule
}

export function ExploreMapExperience({ module }: ExploreMapExperienceProps) {
  const { t } = useTranslation('mapping')
  const { getArea } = useMapSettings()
  const { t: tModule, i18n } = useTranslation(
    module?.translationNamespace ?? 'mapping',
  )
  const [searchParams] = useSearchParams()
  const {
    startExpedition,
    reachCheckpoint,
    getReachedCheckpoints,
    getExpeditionProgress,
  } = useExpeditionProgress()
  const moduleName = module ? tModule(module.titleKey) : ''
  const objectiveGuide = useModuleObjectiveGuide(module)
  const moduleMap = module?.map
  const studyAreas = useStudyAreas(module)
  const area = studyAreas.activeArea
  const savedArea = getArea(studyAreas.mapKey, area.id)
  const layersState = useMapLayersState({
    mapKey: studyAreas.mapKey,
    areaId: area.id,
    layers: area.layers ?? [],
    hasHotspots: Boolean(area.hotspots),
    hasObjects: Boolean(area.objects),
  })
  const reachedCheckpoints = useMemo(
    () => (module ? getReachedCheckpoints(module.id) : []),
    [getReachedCheckpoints, module],
  )
  const language = i18n.resolvedLanguage

  useEffect(() => {
    if (module) startExpedition(module.id)
  }, [module, startExpedition])

  useReportDestination(module?.id, { type: 'explore' })

  const modulePois = useMemo<MapPoi[]>(() => {
    if (!module) return []
    return (
      moduleMap?.pois
        .filter((poi) => !area.poiIds || area.poiIds.includes(poi.id))
        .flatMap((poi) => {
          const PoiContent = poi.infoContent
          const selectedCheckpointId = poi.poiSelectedCheckpointId

          return [
            {
              id: poi.id,
              coordinates: poi.coordinates,
              iconCategory: poi.iconCategory,
              flyoverRadiusMultiplier: poi.flyoverRadiusMultiplier,
              flyoverCylinderHeightMultiplier:
                poi.flyoverCylinderHeightMultiplier,
              flyoverPoiFov: poi.flyoverPoiFov,
              title: i18n.t(poi.titleKey, {
                ns: poi.titleNamespace ?? module.translationNamespace,
                lng: language,
              }),
              isComplete:
                selectedCheckpointId !== undefined &&
                reachedCheckpoints.includes(selectedCheckpointId) &&
                (poi.additionalCompletionCheckpoints ?? []).every(
                  (checkpointId) => reachedCheckpoints.includes(checkpointId),
                ),
              onActivate: selectedCheckpointId
                ? () => reachCheckpoint(module.id, selectedCheckpointId)
                : undefined,
              info: (
                <PoiContent
                  onInteraction={(interactionId) => {
                    const checkpointId = poi.infoCheckpoints?.[interactionId]
                    if (!checkpointId) {
                      throw new Error(
                        `No checkpoint is configured for POI interaction "${interactionId}" on "${poi.id}".`,
                      )
                    }
                    reachCheckpoint(module.id, checkpointId)
                  }}
                />
              ),
            },
          ]
        }) ?? []
    )
  }, [
    moduleMap,
    module,
    area,
    reachedCheckpoints,
    reachCheckpoint,
    i18n,
    language,
  ])

  return (
    <main className="relative h-dvh w-full overflow-hidden">
      <ObjectiveGuideContext.Provider value={objectiveGuide}>
        <StudyAreaContext.Provider value={studyAreas}>
          <MapLayersContext.Provider value={layersState}>
            <AlbertaMap
              ariaLabel={
                module ? t('moduleMapLabel', { moduleName }) : t('mapLabel')
              }
              moduleId={module?.id}
              objectiveGuide={objectiveGuide}
              modulePois={modulePois}
              studyAreaId={area.id}
              studyAreaBounds={area.bounds}
              isPlaneAvailable={area.plane.enabled}
              defaultPoisVisible={
                savedArea.defaultPoisVisible ?? area.defaultPoisVisible
              }
              modulePoisVisible={
                savedArea.modulePoisVisible ?? area.modulePoisVisible
              }
              moduleEntriesVisible={savedArea.moduleEntriesVisible ?? !module}
              moduleStartup={getStudyAreaStartup(area)}
              startFlyover={!module && searchParams.get('flyover') === 'true'}
              mapContent={
                <>
                  <MapLayerRenderer />
                  <LayerInspector />
                  {area.objects && layersState.areObjectsVisible && (
                    <MapObjectLayer objects={area.objects} />
                  )}
                </>
              }
              mapInteractiveContent={
                <>
                  {module &&
                    area.hotspots &&
                    layersState.areHotspotsVisible && (
                      <MapHotspotLayer
                        module={module}
                        hotspots={area.hotspots}
                      />
                    )}
                </>
              }
            >
              {module && (
                <ModuleTitleBar
                  key={module.id}
                  title={moduleName}
                  description={tModule('description')}
                  progress={getExpeditionProgress(module)}
                />
              )}
              <MapActionControls />
              <ExploreMapNavBar moduleId={module?.id} />
            </AlbertaMap>
          </MapLayersContext.Provider>
        </StudyAreaContext.Provider>
      </ObjectiveGuideContext.Provider>
    </main>
  )
}
