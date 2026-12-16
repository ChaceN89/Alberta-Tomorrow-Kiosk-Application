/**
  File: MapControls.tsx | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render a rail button that opens a panel of accessible map appearance and camera settings.

  Usage:
  - Rendered by ExploreMapNavBar in the left rail, from AlbertaMap state.

  Notes:
  - Map behavior and settings remain owned by AlbertaMap.
  - The panel is conditionally rendered from a button instead of a native details element.
  - Escape or a press outside the panel closes it.
 */

// React
import { useEffect, useId, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { SettingsIcon } from '@/components/icons/SettingsIcon'
import { Tooltip } from '@/components/shared/Tooltip'
import {
  basemapStyleSettings,
  poiClusterSettings,
  terrainSettings,
} from '@/mapping/map-settings/globalMapSettings'
import { useMapControls } from './MapControlsContext'

export function MapControls() {
  const controls = useMapControls()
  const {
    hasMapError,
    isMapReady,
    isStyleLoading,
    isResettingMap,
    terrainExaggeration,
    basemapStyleId,
    isHillshadeEnabled,
    isAlbertaBoundaryEnabled,
    isAlbertaBoundaryWallEnabled,
    defaultPoisVisible,
    modulePoisVisible,
    moduleEntriesVisible,
    hasModulePois,
    poiClusterRadius,
    onTerrainExaggerationChange,
    onBasemapStyleChange,
    onHillshadeChange,
    onAlbertaBoundaryChange,
    onAlbertaBoundaryWallChange,
    onDefaultPoisChange,
    onModulePoisChange,
    onModuleEntriesChange,
    onPoiClusterRadiusChange,
  } = controls
  const { t } = useTranslation('mapping')
  const basemapSelectId = useId()
  const basemapHelpId = useId()
  const exaggerationId = useId()
  const exaggerationHelpId = useId()
  const hillshadeId = useId()
  const albertaBoundaryId = useId()
  const albertaBoundaryWallId = useId()
  const defaultPoisId = useId()
  const modulePoisId = useId()
  const moduleEntriesId = useId()
  const poiClusterRadiusId = useId()
  const isDisabled = !isMapReady || isStyleLoading || isResettingMap
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!isOpen) return

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      triggerRef.current?.focus()
    }

    document.addEventListener('pointerdown', closeOnOutsidePress)
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePress)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  return (
    <div ref={rootRef} className="relative">
      <Tooltip text={t('view.title')} placement="right">
        <button
          ref={triggerRef}
          type="button"
          className="flex size-12 items-center justify-center rounded-full border border-line bg-surface text-pine shadow-lg hover:bg-canvas"
          aria-label={t('view.title')}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <SettingsIcon />
        </button>
      </Tooltip>
      {hasMapError && (
        <p
          className="mapping-controls__error mt-2 w-64 max-w-[calc(100vw-6rem)]"
          role="alert"
        >
          {t('terrain.loadError')}
        </p>
      )}

      {isOpen && (
        <section
          id={panelId}
          aria-label={t('view.controls')}
          className="mapping-controls__disclosure absolute top-0 left-full ml-2 w-96 max-w-[calc(100vw-6rem)] shadow-xl"
        >
          <h2 className="mapping-controls__title">{t('view.title')}</h2>

          <div className="mapping-controls__settings">
            <div className="mapping-controls__field">
              <label
                className="mapping-controls__label"
                htmlFor={basemapSelectId}
              >
                {t('view.basemapLabel')}
              </label>
              <select
                id={basemapSelectId}
                className="mapping-controls__select"
                value={basemapStyleId}
                disabled={isDisabled}
                aria-describedby={basemapHelpId}
                onChange={(event) =>
                  onBasemapStyleChange(event.currentTarget.value)
                }
              >
                {basemapStyleSettings.styles.map((style) => (
                  <option key={style.id} value={style.id}>
                    {t(style.labelKey)}
                  </option>
                ))}
              </select>
              <p id={basemapHelpId} className="mapping-controls__help">
                {t('view.basemapHelp')}
              </p>
            </div>

            <label
              className="mapping-controls__check"
              htmlFor={albertaBoundaryId}
            >
              <input
                id={albertaBoundaryId}
                type="checkbox"
                checked={isAlbertaBoundaryEnabled}
                disabled={isDisabled}
                onChange={(event) =>
                  onAlbertaBoundaryChange(event.currentTarget.checked)
                }
              />
              <span className="mapping-controls__check-copy">
                <span className="mapping-controls__label">
                  {t('view.albertaBoundaryLabel')}
                </span>
                <span className="mapping-controls__help">
                  {t('view.albertaBoundaryHelp')}
                </span>
              </span>
            </label>

            <label
              className="mapping-controls__check"
              htmlFor={albertaBoundaryWallId}
            >
              <input
                id={albertaBoundaryWallId}
                type="checkbox"
                checked={isAlbertaBoundaryWallEnabled}
                disabled={isDisabled}
                onChange={(event) =>
                  onAlbertaBoundaryWallChange(event.currentTarget.checked)
                }
              />
              <span className="mapping-controls__check-copy">
                <span className="mapping-controls__label">
                  {t('view.albertaBoundaryWallLabel')}
                </span>
                <span className="mapping-controls__help">
                  {t('view.albertaBoundaryWallHelp')}
                </span>
              </span>
            </label>

            <label className="mapping-controls__check" htmlFor={defaultPoisId}>
              <input
                id={defaultPoisId}
                type="checkbox"
                checked={defaultPoisVisible ?? true}
                disabled={isDisabled}
                onChange={(event) =>
                  onDefaultPoisChange?.(event.currentTarget.checked)
                }
              />
              <span className="mapping-controls__check-copy">
                <span className="mapping-controls__label">
                  {t('view.defaultPoisLabel')}
                </span>
                <span className="mapping-controls__help">
                  {t('view.defaultPoisHelp')}
                </span>
              </span>
            </label>

            <label
              className="mapping-controls__check"
              htmlFor={moduleEntriesId}
            >
              <input
                id={moduleEntriesId}
                type="checkbox"
                checked={moduleEntriesVisible ?? false}
                disabled={isDisabled}
                onChange={(event) =>
                  onModuleEntriesChange?.(event.currentTarget.checked)
                }
              />
              <span className="mapping-controls__check-copy">
                <span className="mapping-controls__label">
                  {t('view.moduleEntriesLabel')}
                </span>
                <span className="mapping-controls__help">
                  {t('view.moduleEntriesHelp')}
                </span>
              </span>
            </label>

            {hasModulePois && (
              <label className="mapping-controls__check" htmlFor={modulePoisId}>
                <input
                  id={modulePoisId}
                  type="checkbox"
                  checked={modulePoisVisible ?? true}
                  disabled={isDisabled}
                  onChange={(event) =>
                    onModulePoisChange?.(event.currentTarget.checked)
                  }
                />
                <span className="mapping-controls__check-copy">
                  <span className="mapping-controls__label">
                    {t('view.expeditionPoisLabel')}
                  </span>
                  <span className="mapping-controls__help">
                    {t('view.expeditionPoisHelp')}
                  </span>
                </span>
              </label>
            )}

            <div className="mapping-controls__field">
              <div className="mapping-controls__range-heading">
                <label
                  className="mapping-controls__label"
                  htmlFor={poiClusterRadiusId}
                >
                  {t('view.poiClusterRadiusLabel')}
                </label>
                <output htmlFor={poiClusterRadiusId}>
                  {poiClusterRadius === 0
                    ? t('view.poiClusterRadiusOff')
                    : t('view.poiClusterRadiusValue', {
                        value: poiClusterRadius,
                      })}
                </output>
              </div>
              <input
                id={poiClusterRadiusId}
                className="mapping-controls__range"
                type="range"
                min={poiClusterSettings.minRadiusPixels}
                max={poiClusterSettings.maxRadiusPixels}
                step={poiClusterSettings.radiusStepPixels}
                value={poiClusterRadius}
                disabled={isDisabled}
                onChange={(event) =>
                  onPoiClusterRadiusChange(Number(event.currentTarget.value))
                }
              />
              <p className="mapping-controls__help">
                {t('view.poiClusterRadiusHelp')}
              </p>
            </div>

            <label className="mapping-controls__check" htmlFor={hillshadeId}>
              <input
                id={hillshadeId}
                type="checkbox"
                checked={isHillshadeEnabled}
                disabled={isDisabled}
                onChange={(event) =>
                  onHillshadeChange(event.currentTarget.checked)
                }
              />
              <span className="mapping-controls__check-copy">
                <span className="mapping-controls__label">
                  {t('view.hillshadeLabel')}
                </span>
                <span className="mapping-controls__help">
                  {t('view.hillshadeHelp')}
                </span>
              </span>
            </label>

            <div className="mapping-controls__field">
              <div className="mapping-controls__range-heading">
                <label
                  className="mapping-controls__label"
                  htmlFor={exaggerationId}
                >
                  {t('view.exaggerationLabel')}
                </label>
                <output htmlFor={exaggerationId}>
                  {t('view.exaggerationValue', { value: terrainExaggeration })}
                </output>
              </div>
              <input
                id={exaggerationId}
                className="mapping-controls__range"
                type="range"
                min={terrainSettings.exaggerationMin}
                max={terrainSettings.exaggerationMax}
                step={terrainSettings.exaggerationStep}
                value={terrainExaggeration}
                disabled={isDisabled}
                aria-describedby={exaggerationHelpId}
                onChange={(event) =>
                  onTerrainExaggerationChange(Number(event.currentTarget.value))
                }
              />
              <p id={exaggerationHelpId} className="mapping-controls__help">
                {t('view.exaggerationHelp')}
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
