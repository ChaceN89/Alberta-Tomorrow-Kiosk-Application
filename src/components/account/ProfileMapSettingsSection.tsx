/**
  File: ProfileMapSettingsSection.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show saved map settings on the profile: the save switch, global settings, and each started map.

  Usage:
  - Rendered on the profile page after the preferences section.

  Notes:
  - This is a second view of the data the map saves, so changes here appear on the map next time.
  - Turning saving off stops reading and writing; earlier choices are kept for when it is turned on.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { baseStudyAreas } from '@/mapping/study-areas/baseStudyAreas'
import { visibleModules } from '@/modules/registry'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { useMapSettings } from '@/save-data/map-settings'
import { ProfileGlobalMapSettings } from './ProfileGlobalMapSettings'
import { ProfileMapAreaSettings } from './ProfileMapAreaSettings'

export function ProfileMapSettingsSection() {
  const { t } = useTranslation('account')
  const { t: tMapping } = useTranslation('mapping')
  const { i18n } = useTranslation()
  const { isSavingEnabled, setSavingEnabled } = useMapSettings()
  const { getExpeditionProgress } = useExpeditionProgress()

  const startedModules = visibleModules.filter(
    (module) =>
      module.map && getExpeditionProgress(module).status !== 'notStarted',
  )

  return (
    <section
      aria-labelledby="profile-map-settings-heading"
      className="panel space-y-4"
    >
      <h2 id="profile-map-settings-heading">
        {t('profile.mapSettings.title')}
      </h2>
      <p className="text-muted">{t('profile.mapSettings.description')}</p>
      <label className="mapping-controls__check">
        <input
          type="checkbox"
          checked={isSavingEnabled}
          onChange={(event) => setSavingEnabled(event.currentTarget.checked)}
        />
        <span className="mapping-controls__check-copy">
          <span className="mapping-controls__label">
            {t('profile.mapSettings.saveSwitch')}
          </span>
          <span className="mapping-controls__help">
            {t('profile.mapSettings.saveSwitchHelp')}
          </span>
        </span>
      </label>

      <ProfileGlobalMapSettings />

      <details className="space-y-3">
        <summary className="cursor-pointer font-semibold">
          {tMapping('studyAreas.alberta.title')}
        </summary>
        {baseStudyAreas.map((area) => (
          <ProfileMapAreaSettings
            key={area.id}
            mapKey="base"
            area={area}
            namespace="mapping"
            hasModulePois={false}
          />
        ))}
      </details>

      {startedModules.map((module) => (
        <details key={module.id} className="space-y-3">
          <summary className="cursor-pointer font-semibold">
            {i18n.t(module.titleKey, {
              ns: module.translationNamespace,
              defaultValue: module.titleKey,
            })}
          </summary>
          {module.map?.studyAreas.map((area) => (
            <ProfileMapAreaSettings
              key={area.id}
              mapKey={module.id}
              area={area}
              namespace={module.translationNamespace}
              hasModulePois={(module.map?.pois.length ?? 0) > 0}
            />
          ))}
        </details>
      ))}
    </section>
  )
}
