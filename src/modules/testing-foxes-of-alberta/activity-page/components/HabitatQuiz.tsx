/**
  File: HabitatQuiz.tsx | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Wildlife expedition quiz view built on the shared quiz system.
  - Supplies translated fox questions and uses one checkpoint for the full quiz.
  - Playing the red-fox sound question records its listening journal step.

  Usage:
  - Rendered by the wildlife module activity page after the learner starts the quiz.

  Notes:
  - Question content lives in module.wildlifeFinder.json under activity.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { buildQuizQuestions } from '@/module-tools/quiz-system/buildQuizQuestions'
import { Quiz } from '@/module-tools/quiz-system/Quiz'
import { TrackPlayButton } from '@/module-tools/media-player/components/TrackPlayButton'
import type { ModuleActivityProps } from '@/modules/types'
import { getPreloadedFoxAudioSource } from '@/modules/testing-foxes-of-alberta/loading/audioCache'
import { foxesOfAlbertaQuizQuestions } from '@/modules/testing-foxes-of-alberta/data/quiz'
import { foxesOfAlbertaTracks } from '@/modules/testing-foxes-of-alberta/data/audio'
import { foxesQuizCompletedCheckpoint } from '@/modules/testing-foxes-of-alberta/journal/checkpoints'
import { foxRedFoxSoundStartedStep } from '@/modules/testing-foxes-of-alberta/journal/steps'
import { foxesQuizQuestionIds } from '@/modules/testing-foxes-of-alberta/data/quiz'

type HabitatQuizProps = Pick<
  ModuleActivityProps,
  | 'completedCheckpoints'
  | 'isJournalEntryStepComplete'
  | 'recordJournalEntryStep'
  | 'unlockCheckpoint'
> & {
  onBackToActivity: () => void
}

export function HabitatQuiz({
  completedCheckpoints,
  recordJournalEntryStep,
  isJournalEntryStepComplete,
  onBackToActivity,
  unlockCheckpoint,
}: HabitatQuizProps) {
  const { t } = useTranslation('wildlifeFinder')
  const redFoxTrack = foxesOfAlbertaTracks[2]
  const redFoxAudioTrack = redFoxTrack.asset.track

  const questions = buildQuizQuestions(
    foxesOfAlbertaQuizQuestions,
    t('quiz.questions', { returnObjects: true }),
    {
      [foxesQuizQuestionIds.redFoxSound]: (
        <TrackPlayButton
          track={{
            ...redFoxAudioTrack,
            src: getPreloadedFoxAudioSource(redFoxAudioTrack.src),
            title: t('listen.tracks.redFoxSound.title'),
            subtitle: t('title'),
          }}
          onStart={() => recordJournalEntryStep(foxRedFoxSoundStartedStep)}
        />
      ),
    },
  )

  return (
    <div className="space-y-6">
      <Quiz
        questions={questions}
        isComplete={completedCheckpoints.includes(foxesQuizCompletedCheckpoint)}
        completedQuestionIds={foxesOfAlbertaQuizQuestions
          .filter(({ id }) => isJournalEntryStepComplete(id))
          .map(({ id }) => id)}
        onStart={() => unlockCheckpoint(foxesQuizCompletedCheckpoint)}
        onQuestionCorrect={recordJournalEntryStep}
        renderComplete={({ restart }) => (
          <div className="panel space-y-4">
            <h2>{t('quiz.complete.title')}</h2>
            <p className="text-muted">{t('quiz.complete.description')}</p>
            <button
              type="button"
              className="button-secondary"
              onClick={restart}
            >
              {t('quiz.complete.retry')}
            </button>
          </div>
        )}
      />
      <button type="button" className="button" onClick={onBackToActivity}>
        {t('quiz.backToActivity')}
      </button>
    </div>
  )
}
