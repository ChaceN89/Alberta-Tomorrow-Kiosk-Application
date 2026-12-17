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
import { useMapControls } from '../components/MapControlsContext'
import { useStudyAreaContext } from '../study-areas/StudyAreaContext'
import { LayerRow } from './LayerRow'
import { LayerToggle } from './LayerToggle'
import { useMapLayersContext } from './MapLayersContext'

export function MapLayersPanel() {
  const { t } = useTranslation('mapping')
  const { i18n } = useTranslation()
  const { namespace } = useStudyAreaContext()
  const layers = useMapLayersContext()
  const controls = useMapControls()
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  useDismissiblePanel(isOpen, setIsOpen, rootRef, triggerRef, true)

  const translate = (key: string) =>
    i18n.t(key, { ns: namespace, defaultValue: key })
  const isBaseMap = namespace === 'mapping'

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
          className="mapping-controls__disclosure absolute top-0 left-full ml-2 w-96 max-w-[calc(100vw-6rem)] shadow-xl"
        >
          <h2 className="mapping-controls__title">{t('layers.title')}</h2>
          <div className="mapping-controls__settings">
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
              <ul className="grid gap-1">
                {layers.layers.map((layer) => (
                  <LayerRow
                    key={layer.id}
                    title={translate(layer.titleKey)}
                    color={layers.getLayerColor(layer)}
                    isVisible={layers.isLayerVisible(layer)}
                    onVisibleChange={(value) =>
                      layers.setLayerVisible(layer.id, value)
                    }
                    onColorChange={(color) =>
                      layers.setLayerColor(layer.id, color)
                    }
                  />
                ))}
              </ul>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
