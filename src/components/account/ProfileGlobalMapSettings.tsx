/**
  File: ProfileGlobalMapSettings.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show the Map global settings on the profile page, as a second view of the same saved values.

  Usage:
  - Rendered by ProfileMapSettingsSection.

  Notes:
  - Changing a value here saves it, and the map applies it the next time it opens.
  - Anything not saved shows the current default.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import {
  albertaBoundarySettings,
  basemapStyleSettings,
  getStartupBasemapStyleId,
  poiClusterSettings,
  terrainSettings,
} from '@/mapping/map-settings/globalMapSettings'
import { LayerToggle } from '@/mapping/layers/LayerToggle'
import { useMapSettings } from '@/save-data/map-settings'

export function ProfileGlobalMapSettings() {
  const { t } = useTranslation('mapping')
  const { t: tAccount } = useTranslation('account')
  const { global, updateGlobal, resetGlobal } = useMapSettings()

  const basemapStyleId =
    global.basemapStyleId ?? getStartupBasemapStyleId(undefined)
  const radius =
    global.poiClusterRadius ?? poiClusterSettings.defaultRadiusPixels
  const exaggeration =
    global.terrainExaggeration ?? terrainSettings.defaultExaggeration

  return (
    <div className="space-y-4">
      <h3>{tAccount('profile.mapSettings.globalTitle')}</h3>
      <label className="grid gap-1">
        <span className="mapping-controls__label">
          {t('view.basemapLabel')}
        </span>
        <select
          className="mapping-controls__select"
          value={basemapStyleId}
          onChange={(event) =>
            updateGlobal({ basemapStyleId: event.currentTarget.value })
          }
        >
          {basemapStyleSettings.styles.map((style) => (
            <option key={style.id} value={style.id}>
              {t(style.labelKey)}
            </option>
          ))}
        </select>
      </label>
      <LayerToggle
        label={t('view.albertaBoundaryLabel')}
        help={t('view.albertaBoundaryHelp')}
        checked={
          global.isAlbertaBoundaryEnabled ??
          albertaBoundarySettings.enabledByDefault
        }
        onChange={(value) => updateGlobal({ isAlbertaBoundaryEnabled: value })}
      />
      <LayerToggle
        label={t('view.albertaBoundaryWallLabel')}
        help={t('view.albertaBoundaryWallHelp')}
        checked={
          global.isAlbertaBoundaryWallEnabled ??
          albertaBoundarySettings.wallEnabledByDefault
        }
        onChange={(value) =>
          updateGlobal({ isAlbertaBoundaryWallEnabled: value })
        }
      />
      <LayerToggle
        label={t('view.hillshadeLabel')}
        help={t('view.hillshadeHelp')}
        checked={
          global.isHillshadeEnabled ?? terrainSettings.hillshadingDefault
        }
        onChange={(value) => updateGlobal({ isHillshadeEnabled: value })}
      />
      <label className="grid gap-1">
        <span className="mapping-controls__range-heading">
          <span className="mapping-controls__label">
            {t('view.poiClusterRadiusLabel')}
          </span>
          <output>
            {radius === 0
              ? t('view.poiClusterRadiusOff')
              : t('view.poiClusterRadiusValue', { value: radius })}
          </output>
        </span>
        <input
          className="mapping-controls__range"
          type="range"
          min={poiClusterSettings.minRadiusPixels}
          max={poiClusterSettings.maxRadiusPixels}
          step={poiClusterSettings.radiusStepPixels}
          value={radius}
          onChange={(event) =>
            updateGlobal({
              poiClusterRadius: Number(event.currentTarget.value),
            })
          }
        />
      </label>
      <label className="grid gap-1">
        <span className="mapping-controls__range-heading">
          <span className="mapping-controls__label">
            {t('view.exaggerationLabel')}
          </span>
          <output>
            {t('view.exaggerationValue', { value: exaggeration })}
          </output>
        </span>
        <input
          className="mapping-controls__range"
          type="range"
          min={terrainSettings.exaggerationMin}
          max={terrainSettings.exaggerationMax}
          step={terrainSettings.exaggerationStep}
          value={exaggeration}
          onChange={(event) =>
            updateGlobal({
              terrainExaggeration: Number(event.currentTarget.value),
            })
          }
        />
      </label>
      <button
        type="button"
        className="mapping-controls__reset"
        onClick={resetGlobal}
      >
        {t('view.reset')}
      </button>
    </div>
  )
}
