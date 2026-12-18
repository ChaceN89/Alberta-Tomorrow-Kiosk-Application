/**
  File: ProfilePreferencesSection.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Manage browser-local preferences from the profile page.

  Usage:
  - Rendered between the teacher roster and local data sections.

  Notes:
  - Preferences remain local until account-backed settings are implemented.
 */

// React
import { useEffect, useId, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { getSavedDarkMode, setDarkMode } from '@/app/theme/appearance'
import {
  isSupportedLanguage,
  saveLanguage,
  supportedLanguages,
} from '@/app/language/languagePreference'
import { resetTutorialProgress } from '@/save-data/tutorial-progress/resetTutorialProgress'
import { useTutorial } from '@/tutorials/useTutorial'
import {
  clearObjectiveGuidePosition,
  isObjectiveGuidePositionSavingEnabled,
  setObjectiveGuidePositionSavingEnabled,
} from '@/save-data/objective-guide-position/objectiveGuidePositionStorage'
import {
  getObjectivesVisible,
  setObjectivesVisible,
} from '@/save-data/objective-preferences/objectivePreferencesStorage'

export function ProfilePreferencesSection() {
  const { t, i18n } = useTranslation('account')
  const { t: tGlobal } = useTranslation('global')
  const currentLanguage = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : 'en'
  const [isDarkMode, setIsDarkMode] = useState(getSavedDarkMode)
  const [areObjectivesVisible, setAreObjectivesVisible] =
    useState(getObjectivesVisible)
  const [
    isObjectivePositionSavingEnabled,
    setIsObjectivePositionSavingEnabled,
  ] = useState(isObjectiveGuidePositionSavingEnabled)
  const [preferenceError, setPreferenceError] = useState('')
  const [resetMessage, setResetMessage] = useState('')
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false)
  const resetDialogRef = useRef<HTMLDialogElement>(null)
  const resetDialogId = useId()
  const resetDialogTitleId = useId()
  const resetDialogDescriptionId = useId()
  const { isAutoStartEnabled, setAutoStartEnabled, resetAutoStartPreference } =
    useTutorial()

  useEffect(() => {
    const dialog = resetDialogRef.current
    if (!dialog) return

    if (isResetDialogOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isResetDialogOpen && dialog.open) {
      dialog.close()
    }
  }, [isResetDialogOpen])

  const handleLanguageChange = (value: string) => {
    if (!isSupportedLanguage(value)) return
    setResetMessage('')
    void i18n.changeLanguage(value)
    setPreferenceError(
      saveLanguage(value) ? '' : t('profile.preferenceSaveError'),
    )
  }

  const handleDarkModeChange = (nextIsDarkMode: boolean) => {
    setIsDarkMode(nextIsDarkMode)
    setResetMessage('')
    setPreferenceError(
      setDarkMode(nextIsDarkMode) ? '' : t('profile.preferenceSaveError'),
    )
  }

  const handleAutoStartChange = (isEnabled: boolean) => {
    setResetMessage('')
    setPreferenceError(
      setAutoStartEnabled(isEnabled) ? '' : t('profile.preferenceSaveError'),
    )
  }

  const handleObjectivePositionSavingChange = (isEnabled: boolean) => {
    const saved = setObjectiveGuidePositionSavingEnabled(isEnabled)
    setIsObjectivePositionSavingEnabled(isEnabled)
    setResetMessage('')
    setPreferenceError(saved ? '' : t('profile.preferenceSaveError'))
  }

  const resetObjectivePositions = () => {
    const saved =
      clearObjectiveGuidePosition('app') && clearObjectiveGuidePosition('map')
    setResetMessage('')
    setPreferenceError(saved ? '' : t('profile.preferenceSaveError'))
  }

  const handleObjectivesVisibleChange = (isVisible: boolean) => {
    const saved = setObjectivesVisible(isVisible)
    setAreObjectivesVisible(isVisible)
    setResetMessage('')
    setPreferenceError(saved ? '' : t('profile.preferenceSaveError'))
  }

  const handleTutorialReset = () => {
    resetTutorialProgress()
    const preferenceSaved = resetAutoStartPreference()
    setIsResetDialogOpen(false)
    if (!preferenceSaved) {
      setPreferenceError(t('profile.preferenceSaveError'))
      setResetMessage('')
      return
    }

    setPreferenceError('')
    setResetMessage(t('profile.resetTutorialProgressSuccess'))
  }

  return (
    <section
      id="profile-preferences"
      aria-labelledby="profile-preferences-heading"
      className="panel scroll-mt-24 space-y-4"
    >
      <h2 id="profile-preferences-heading">{t('profile.preferences')}</h2>
      <fieldset
        id="profile-appearance"
        className="profile-preference-group mt-5 space-y-3 border-t border-line scroll-mt-24"
      >
        <legend className="text-lg font-bold">{t('profile.appearance')}</legend>
        <label className="flex min-h-12 items-center justify-between gap-4">
          <span>
            <span className="block font-semibold">{t('profile.language')}</span>
            <span className="block text-sm text-muted">
              {t('profile.languageDescription')}
            </span>
          </span>
          <select
            value={currentLanguage}
            onChange={(event) => handleLanguageChange(event.target.value)}
            className="form-control w-auto"
          >
            {supportedLanguages.map((language) => (
              <option key={language} value={language}>
                {tGlobal(`language.${language}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-h-12 items-center justify-between gap-4">
          <span>
            <span className="block font-semibold">{t('profile.darkMode')}</span>
            <span className="block text-sm text-muted">
              {t('profile.darkModeDescription')}
            </span>
          </span>
          <input
            type="checkbox"
            checked={isDarkMode}
            onChange={(event) => handleDarkModeChange(event.target.checked)}
            className="size-6 accent-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          />
        </label>
      </fieldset>
      <fieldset
        id="profile-tutorials"
        className="profile-preference-group mt-5 space-y-3 border-t border-line scroll-mt-24"
      >
        <legend className="text-lg font-bold">{t('profile.tutorials')}</legend>
        <label className="flex min-h-12 items-center justify-between gap-4">
          <span>
            <span className="block font-semibold">
              {t('profile.autoStartTutorials')}
            </span>
            <span className="block text-sm text-muted">
              {t('profile.autoStartTutorialsDescription')}
            </span>
          </span>
          <input
            type="checkbox"
            checked={isAutoStartEnabled}
            onChange={(event) => handleAutoStartChange(event.target.checked)}
            className="size-6 accent-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          />
        </label>
        <button
          type="button"
          className="button-secondary"
          aria-haspopup="dialog"
          aria-controls={resetDialogId}
          onClick={() => {
            setPreferenceError('')
            setResetMessage('')
            setIsResetDialogOpen(true)
          }}
        >
          {t('profile.resetTutorialPopups')}
        </button>
        <p className="text-sm text-muted">
          {t('profile.resetTutorialPopupsDescription')}
        </p>
      </fieldset>
      <fieldset
        id="profile-objectives"
        className="profile-preference-group mt-5 space-y-3 border-t border-line scroll-mt-24"
      >
        <legend className="text-lg font-bold">{t('profile.objectives')}</legend>
        <label className="flex min-h-12 items-center justify-between gap-4">
          <span>
            <span className="block font-semibold">
              {t('profile.showObjectives')}
            </span>
            <span className="block text-sm text-muted">
              {t('profile.showObjectivesDescription')}
            </span>
          </span>
          <input
            type="checkbox"
            checked={areObjectivesVisible}
            onChange={(event) =>
              handleObjectivesVisibleChange(event.currentTarget.checked)
            }
            className="size-6 accent-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          />
        </label>
        <label className="flex min-h-12 items-center justify-between gap-4">
          <span>
            <span className="block font-semibold">
              {t('profile.saveObjectiveMarkerPosition')}
            </span>
            <span className="block text-sm text-muted">
              {t('profile.saveObjectiveMarkerPositionDescription')}
            </span>
          </span>
          <input
            type="checkbox"
            checked={isObjectivePositionSavingEnabled}
            disabled={!areObjectivesVisible}
            onChange={(event) =>
              handleObjectivePositionSavingChange(event.currentTarget.checked)
            }
            className="size-6 accent-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          />
        </label>
        <button
          type="button"
          className="button-secondary mt-2"
          disabled={!areObjectivesVisible}
          onClick={resetObjectivePositions}
        >
          {t('profile.resetObjectiveMarkerPosition')}
        </button>
      </fieldset>
      {resetMessage && (
        <p role="status" className="text-sm text-muted">
          {resetMessage}
        </p>
      )}
      {preferenceError && (
        <p role="alert" className="text-sm text-red-700">
          {preferenceError}
        </p>
      )}
      <dialog
        ref={resetDialogRef}
        id={resetDialogId}
        aria-modal="true"
        aria-labelledby={resetDialogTitleId}
        aria-describedby={resetDialogDescriptionId}
        className="confirmation-dialog"
        onCancel={() => setIsResetDialogOpen(false)}
        onClose={() => setIsResetDialogOpen(false)}
      >
        <div className="space-y-4 p-6">
          <h2 id={resetDialogTitleId}>
            {t('profile.resetTutorialConfirmationTitle')}
          </h2>
          <p id={resetDialogDescriptionId}>
            {t('profile.resetTutorialConfirmationDescription')}
          </p>
          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              className="button-secondary"
              onClick={() => setIsResetDialogOpen(false)}
            >
              {t('profile.cancelResetTutorialProgress')}
            </button>
            <button
              type="button"
              className="button-danger"
              onClick={handleTutorialReset}
            >
              {t('profile.confirmResetTutorialProgress')}
            </button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
