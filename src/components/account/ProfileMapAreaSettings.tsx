/**
  File: ProfileMapAreaSettings.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show one study area's saved layer choices on the profile page, with the same controls as the map.

  Usage:
  - Rendered by ProfileMapSettingsSection for the base map and each started expedition.

  Notes:
  - Reset forgets this area's saved choices, so it returns to the module's defaults.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import {
  getLayerGroupTitle,
  getLayerTitle,
} from '@/mapping/layers/getLayerTitle'
import { LayerList } from '@/mapping/layers/LayerList'
import { LayerToggle } from '@/mapping/layers/LayerToggle'
import type { StudyArea } from '@/mapping/study-areas/types'
import type { MapPoiTranslationNamespace } from '@/modules/types'
import { useMapSettings } from '@/save-data/map-settings'

type ProfileMapAreaSettingsProps = {
  mapKey: string
  area: StudyArea
  namespace: MapPoiTranslationNamespace
  hasModulePois: boolean
}

export function ProfileMapAreaSettings({
  mapKey,
  area,
  namespace,
  hasModulePois,
}: ProfileMapAreaSettingsProps) {
  const { t } = useTranslation('mapping')
  const { t: tAccount } = useTranslation('account')
  const { i18n } = useTranslation()
  const { getArea, updateArea, updateLayer, resetArea } = useMapSettings()
  const saved = getArea(mapKey, area.id)
  const isBaseMap = mapKey === 'base'
  const translate = (key: string) =>
    i18n.t(key, { ns: namespace, defaultValue: key })

  return (
    <section className="space-y-3 border-t border-line pt-3">
      <h4 className="text-lg font-semibold">{translate(area.titleKey)}</h4>
      {isBaseMap ? (
        <>
          <LayerToggle
            label={t('layers.basePois')}
            help={t('layers.basePoisHelp')}
            checked={
              saved.defaultPoisVisible ?? area.defaultPoisVisible ?? true
            }
            onChange={(value) =>
              updateArea(mapKey, area.id, { defaultPoisVisible: value })
            }
          />
          <LayerToggle
            label={t('layers.moduleEntries')}
            help={t('layers.moduleEntriesHelp')}
            checked={saved.moduleEntriesVisible ?? true}
            onChange={(value) =>
              updateArea(mapKey, area.id, { moduleEntriesVisible: value })
            }
          />
        </>
      ) : (
        <>
          {hasModulePois && (
            <LayerToggle
              label={t('layers.expeditionPois')}
              help={t('layers.expeditionPoisHelp')}
              checked={
                saved.modulePoisVisible ?? area.modulePoisVisible ?? true
              }
              onChange={(value) =>
                updateArea(mapKey, area.id, { modulePoisVisible: value })
              }
            />
          )}
          {area.hotspots && (
            <LayerToggle
              label={t('layers.hotspots')}
              help={t('layers.hotspotsHelp')}
              checked={saved.hotspotsVisible ?? true}
              onChange={(value) =>
                updateArea(mapKey, area.id, { hotspotsVisible: value })
              }
            />
          )}
          {area.objects && (
            <LayerToggle
              label={t('layers.objects')}
              help={t('layers.objectsHelp')}
              checked={saved.objectsVisible ?? true}
              onChange={(value) =>
                updateArea(mapKey, area.id, { objectsVisible: value })
              }
            />
          )}
        </>
      )}
      {area.layers && (
        <LayerList
          layers={area.layers}
          getTitle={(layer) => getLayerTitle(i18n, layer, namespace)}
          getGroupTitle={(group) => getLayerGroupTitle(i18n, group, namespace)}
          getColor={(layer) => saved.layers?.[layer.id]?.color ?? layer.color}
          isVisible={(layer) =>
            saved.layers?.[layer.id]?.visible ?? layer.defaultVisible ?? false
          }
          onVisibleChange={(layerId, visible) =>
            updateLayer(mapKey, area.id, layerId, { visible })
          }
          onColorChange={(layerId, color) =>
            updateLayer(mapKey, area.id, layerId, { color })
          }
        />
      )}
      <button
        type="button"
        className="mapping-controls__reset"
        onClick={() => resetArea(mapKey, area.id)}
      >
        {tAccount('profile.mapSettings.resetArea')}
      </button>
    </section>
  )
}
