/**
  File: ActivityPage.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Wildlife expedition with two views: listen to audio clips, then take the habitat quiz.
  - Uses shared module tools and records main checkpoints plus optional discoveries.

  Usage:
  - Lazy-loaded as the wildlife module's activity page.

  Notes:
  - ListenSection and HabitatQuiz hold each view; this file only switches between them.
 */

// React
import { useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { getModuleOverviewPath } from '@/modules/routes'
import type { ModuleActivityProps } from '@/modules/types'
import { HabitatQuiz } from './components/HabitatQuiz'
import { ListenSection } from './components/ListenSection'
import { FoxDenFlashlightFinder } from './components/FoxDenFlashlightFinder'
import { ViewerExamples } from './components/ViewerExamples'

type View = 'activity' | 'quiz'

export default function FoxesOfAlberta({
  moduleId,
  completedCheckpoints,
  completeCheckpoint,
  unlockCheckpoint,
  recordJournalDiscovery,
  isJournalDiscoveryComplete,
  recordJournalEntryStep,
  isJournalEntryStepComplete,
}: ModuleActivityProps) {
  const { t } = useTranslation('wildlifeFinder')
  const [view, setView] = useState<View>('activity')

  const startQuiz = () => setView('quiz')
  const showActivity = () => setView('activity')

  return (
    <section aria-labelledby="activity-title" className="w-full space-y-6">
      <div className="max-w-3xl space-y-6">
        <p className="font-semibold text-pine">{t('category')}</p>
        <h1 id="activity-title">{t('title')}</h1>
        <p className="text-lg text-muted">{t('activity.introduction')}</p>
      </div>
      {view === 'activity' ? (
        <>
          <ListenSection
            completedCheckpoints={completedCheckpoints}
            completeCheckpoint={completeCheckpoint}
            recordJournalEntryStep={recordJournalEntryStep}
            isJournalEntryStepComplete={isJournalEntryStepComplete}
          />
          <ViewerExamples
            completedCheckpoints={completedCheckpoints}
            completeCheckpoint={completeCheckpoint}
            recordJournalDiscovery={recordJournalDiscovery}
          />
          <FoxDenFlashlightFinder
            unlockCheckpoint={unlockCheckpoint}
            recordJournalDiscovery={recordJournalDiscovery}
            isJournalDiscoveryComplete={isJournalDiscoveryComplete}
          />
          <div className="panel space-y-4">
            <h2>{t('quiz.heading')}</h2>
            <p className="text-muted">{t('quiz.description')}</p>
            <button type="button" className="button" onClick={startQuiz}>
              {t('quiz.start')}
            </button>
          </div>
        </>
      ) : (
        <HabitatQuiz
          completedCheckpoints={completedCheckpoints}
          unlockCheckpoint={unlockCheckpoint}
          recordJournalEntryStep={recordJournalEntryStep}
          isJournalEntryStepComplete={isJournalEntryStepComplete}
          onBackToActivity={showActivity}
        />
      )}
      <Link to={getModuleOverviewPath(moduleId)} className="button-secondary">
        {t('backToOverview')}
      </Link>
    </section>
  )
}
