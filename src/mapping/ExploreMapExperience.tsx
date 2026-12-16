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
import type { LearningModule } from '@/modules/types'
import type { MapPoi } from './components/MapPoiMarker'
import { AlbertaMap } from './AlbertaMap'
import { MapActionControls } from './components/MapActionControls'
import { ExploreMapNavBar } from './components/ExploreMapNavBar'
import { MapControls } from './components/MapControls'
import { ModuleTitleBar } from './components/ModuleTitleBar'
import { getModuleActivityPath } from '@/modules/routes'

type ExploreMapExperienceProps = {
  module?: LearningModule
}

export function ExploreMapExperience({ module }: ExploreMapExperienceProps) {
  const { t } = useTranslation('mapping')
  const { t: tModule, i18n } = useTranslation(
    module?.translationNamespace ?? 'mapping',
  )
  const [searchParams] = useSearchParams()
  const {
    startExpedition,
    completeCheckpoint,
    unlockCheckpoint,
    recordJournalEntryStep,
    getCompletedCheckpoints,
    getExpeditionProgress,
  } = useExpeditionProgress()
  const moduleName = module ? tModule(module.titleKey) : ''
  const moduleMap = module?.map
  const completedCheckpoints = useMemo(
    () => (module ? getCompletedCheckpoints(module.id) : []),
    [getCompletedCheckpoints, module],
  )
  const language = i18n.resolvedLanguage

  useEffect(() => {
    if (module) startExpedition(module.id)
  }, [module, startExpedition])

  const modulePois = useMemo<MapPoi[]>(() => {
    if (!module) return []
    return (
      moduleMap?.pois.flatMap((poi) => {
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
              completedCheckpoints.includes(selectedCheckpointId) &&
              (poi.additionalCompletionCheckpoints ?? []).every(
                (checkpointId) => completedCheckpoints.includes(checkpointId),
              ),
            onActivate: selectedCheckpointId
              ? () => {
                  const requiresSteps =
                    (module.journalEntries[selectedCheckpointId]?.requiredSteps
                      ?.length ?? 0) > 0

                  if (requiresSteps) {
                    unlockCheckpoint(module.id, selectedCheckpointId)
                  } else {
                    completeCheckpoint(module.id, selectedCheckpointId)
                  }
                }
              : undefined,
            info: (
              <PoiContent
                onInteraction={(interactionId) => {
                  const stepId = poi.infoJournalSteps?.[interactionId]
                  if (stepId) {
                    recordJournalEntryStep(module.id, stepId)
                    return
                  }

                  const checkpointId = poi.infoCheckpoints?.[interactionId]
                  if (!checkpointId) {
                    throw new Error(
                      `No checkpoint is configured for POI interaction "${interactionId}" on "${poi.id}".`,
                    )
                  }
                  completeCheckpoint(module.id, checkpointId)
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
    completedCheckpoints,
    completeCheckpoint,
    unlockCheckpoint,
    recordJournalEntryStep,
    i18n,
    language,
  ])

  return (
    <main className="relative h-dvh w-full overflow-hidden">
      <AlbertaMap
        ariaLabel={module ? t('moduleMapLabel', { moduleName }) : t('mapLabel')}
        moduleId={module?.id}
        modulePois={modulePois}
        defaultPoisVisible={moduleMap?.settings.defaultPoisVisible}
        modulePoisVisible={moduleMap?.settings.modulePoisVisible}
        moduleStartup={moduleMap?.settings.startup}
        startFlyover={!module && searchParams.get('flyover') === 'true'}
      >
        <MapControls />
        {module && (
          <ModuleTitleBar
            key={module.id}
            title={moduleName}
            description={tModule('description')}
            progress={getExpeditionProgress(module)}
          />
        )}
        <MapActionControls />
        <ExploreMapNavBar
          moduleId={module?.id}
          activityPath={
            module?.activityPage ? getModuleActivityPath(module.id) : undefined
          }
        />
      </AlbertaMap>
    </main>
  )
}
