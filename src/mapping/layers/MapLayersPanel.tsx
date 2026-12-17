/**
  File: MapLayersPanel.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Provide the layers button and panel: what to show on the map, and the map's legend.

  Usage:
  - Rendered in the map rail below the reset button.

  Notes:
  - Base map shows base places and expedition starts; an expedition shows its own points and hotspots.
  - Base map places cannot be turned on inside an expedition.
  - The panel stays open while the map is moved, so layers can be toggled as you explore.
  - The panel reaches up to just below the top row of buttons so a long list has room.
  - Layers in a group are dropdowns with buttons to turn the whole group on or off.
  - Reset puts this study area back to the module's defaults and forgets its saved choices.
  - The button pings once when the map opens so players notice it.
 */

// React
import { useId, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { LayersIcon } from '@/components/icons/LayersIcon'
import { Tooltip } from '@/components/shared/Tooltip'
import { useDismissiblePanel } from '../components/useDismissiblePanel'
import { useMapSettings } from '@/save-data/map-settings'
import { useMapControls } from '../components/MapControlsContext'
import { useStudyAreaContext } from '../study-areas/StudyAreaContext'
import { getLayerGroupTitle, getLayerTitle } from './getLayerTitle'
import { LayerList } from './LayerList'
import { LayerToggle } from './LayerToggle'
import { useMapLayersContext } from './MapLayersContext'

export function MapLayersPanel() {
  const { t } = useTranslation('mapping')
  const { i18n } = useTranslation()
  const { namespace, mapKey, activeArea } = useStudyAreaContext()
  const { resetArea } = useMapSettings()
  const layers = useMapLayersContext()
  const controls = useMapControls()
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  useDismissiblePanel(isOpen, setIsOpen, rootRef, triggerRef, true)

  const isBaseMap = namespace === 'mapping'

  // Function: Put this study area back to the module's defaults and forget its saved choices.
  const resetLayers = () => {
    controls.onDefaultPoisChange?.(activeArea.defaultPoisVisible ?? true)
    controls.onModulePoisChange?.(activeArea.modulePoisVisible ?? true)
    controls.onModuleEntriesChange?.(isBaseMap)
    resetArea(mapKey, activeArea.id)
  }

  return (
    <div ref={rootRef} className="relative">
      <Tooltip text={t('layers.title')} placement="right">
        <button
          ref={triggerRef}
          type="button"
          className="mapping-layers__button flex size-12 items-center justify-center rounded-full border border-line bg-surface text-pine shadow-lg hover:bg-canvas"
          aria-label={t('layers.title')}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <LayersIcon />
        </button>
      </Tooltip>
      {isOpen && (
        <section
          id={panelId}
          aria-label={t('layers.title')}
          className="mapping-controls__disclosure mapping-layers__panel shadow-xl"
        >
          <h2 className="mapping-controls__title">{t('layers.title')}</h2>
          <div className="mapping-controls__settings mapping-layers__settings">
            {isBaseMap ? (
              <>
                <LayerToggle
                  label={t('layers.basePois')}
                  help={t('layers.basePoisHelp')}
                  checked={controls.defaultPoisVisible ?? true}
                  onChange={(value) => controls.onDefaultPoisChange?.(value)}
                />
                <LayerToggle
                  label={t('layers.moduleEntries')}
                  help={t('layers.moduleEntriesHelp')}
                  checked={controls.moduleEntriesVisible ?? false}
                  onChange={(value) => controls.onModuleEntriesChange?.(value)}
                />
              </>
            ) : (
              <>
                {controls.hasModulePois && (
                  <LayerToggle
                    label={t('layers.expeditionPois')}
                    help={t('layers.expeditionPoisHelp')}
                    checked={controls.modulePoisVisible ?? true}
                    onChange={(value) => controls.onModulePoisChange?.(value)}
                  />
                )}
                {layers.hasObjects && (
                  <LayerToggle
                    label={t('layers.objects')}
                    help={t('layers.objectsHelp')}
                    checked={layers.areObjectsVisible}
                    onChange={layers.setObjectsVisible}
                  />
                )}
                {layers.hasHotspots && (
                  <LayerToggle
                    label={t('layers.hotspots')}
                    help={t('layers.hotspotsHelp')}
                    checked={layers.areHotspotsVisible}
                    onChange={layers.setHotspotsVisible}
                  />
                )}
              </>
            )}
            {layers.layers.length > 0 && (
              <LayerList
                layers={layers.layers}
                getTitle={(layer) => getLayerTitle(i18n, layer, namespace)}
                getGroupTitle={(group) =>
                  getLayerGroupTitle(i18n, group, namespace)
                }
                getColor={layers.getLayerColor}
                isVisible={layers.isLayerVisible}
                onVisibleChange={layers.setLayerVisible}
                onColorChange={layers.setLayerColor}
              />
            )}
            <button
              type="button"
              className="mapping-controls__reset"
              onClick={resetLayers}
            >
              {t('layers.reset')}
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
