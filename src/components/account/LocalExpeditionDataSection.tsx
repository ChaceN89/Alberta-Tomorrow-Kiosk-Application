/**
  File: LocalExpeditionDataSection.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Explain and reset expedition data stored in this browser.

  Usage:
  - Rendered last on the profile page.

  Notes:
  - Resetting local data does not log the learner out or alter preferences.
 */

// React
import { useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useAlbertaDiscoveries } from '@/save-data/alberta-discoveries/useAlbertaDiscoveries'
import { useExpeditionProgress } from '@/save-data/expedition-progress/provider/useExpeditionProgress'
import { useMapSettings } from '@/save-data/map-settings'
import { resetTutorialProgress } from '@/save-data/tutorial-progress/resetTutorialProgress'
import { useTutorial } from '@/tutorials/useTutorial'
import { clearObjectiveGuidePosition } from '@/save-data/objective-guide-position/objectiveGuidePositionStorage'

export function LocalExpeditionDataSection() {
  const { t } = useTranslation('account')
  const { resetExpeditionProgress } = useExpeditionProgress()
  const { resetDiscoveries } = useAlbertaDiscoveries()
  const { resetAll: resetMapSettings } = useMapSettings()
  const { restartTutorial } = useTutorial()
  const [isResetting, setIsResetting] = useState(false)
  const [resetMessage, setResetMessage] = useState('')
  const [resetFailed, setResetFailed] = useState(false)

  const handleReset = async () => {
    if (!window.confirm(t('profile.resetConfirmation'))) return

    setIsResetting(true)
    setResetMessage('')
    setResetFailed(false)

    try {
      const [progressCleared, discoveriesCleared, mapSettingsCleared] =
        await Promise.all([
          resetExpeditionProgress(),
          resetDiscoveries(),
          resetMapSettings(),
        ])
      resetTutorialProgress()
      const objectivePositionCleared =
        clearObjectiveGuidePosition('app') && clearObjectiveGuidePosition('map')

      if (
        !progressCleared ||
        !discoveriesCleared ||
        !mapSettingsCleared ||
        !objectivePositionCleared
      ) {
        setResetFailed(true)
        setResetMessage(t('profile.resetError'))
        return
      }

      setResetMessage(t('profile.resetSuccess'))
      restartTutorial()
    } catch (error) {
      console.error('Failed to reset local expedition data.', error)
      setResetFailed(true)
      setResetMessage(t('profile.resetError'))
    } finally {
      setIsResetting(false)
    }
  }

  return (
    <section
      id="profile-reset-data"
      aria-labelledby="profile-data-heading"
      className="panel scroll-mt-24 space-y-4"
    >
      <h2 id="profile-data-heading">{t('profile.localData')}</h2>
      <p className="text-muted">{t('profile.localDataDescription')}</p>
      <button
        type="button"
        className="button-danger"
        disabled={isResetting}
        onClick={() => void handleReset()}
      >
        {isResetting ? t('profile.resetting') : t('profile.resetButton')}
      </button>
      {resetMessage && (
        <p
          role={resetFailed ? 'alert' : 'status'}
          className={
            resetFailed ? 'text-sm text-red-700' : 'text-sm text-muted'
          }
        >
          {resetMessage}
        </p>
      )}
    </section>
  )
}
