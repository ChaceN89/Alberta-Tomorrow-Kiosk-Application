/**
  File: ModuleQuizPage.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Find a module's quiz by id and show it inside the normal site layout.

  Usage:
  - Rendered by /expeditions/:moduleId/quizzes/:quizId.

  Notes:
  - The quiz runner replaces the placeholder body when the quiz system is rebuilt.
  - Unknown modules or quizzes show the shared not-found state.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { useParams } from 'react-router-dom'

// Application code
import { ModuleNotFound } from '@/components/modules/ModuleNotFound'
import { ModuleDestinationGate } from '@/components/modules/ModuleDestinationGate'
import { ModuleSectionLinks } from '@/components/modules/ModuleSectionLinks'
import { visibleModules } from '@/modules/registry'
import { useReportDestination } from '@/save-data/expedition-session'
import { useModuleCheckpointProps } from './useModuleCheckpointProps'
import type { LearningModule } from '@/modules/types'

function QuizRunner({
  module,
  quizId,
}: {
  module: LearningModule
  quizId: string
}) {
  const { t: tGlobal, i18n } = useTranslation('global')
  useModuleCheckpointProps(module)
  useReportDestination(module.id, { type: 'quiz', quizId })
  const quiz = module.quizzes?.find((entry) => entry.id === quizId)

  if (!quiz) return <ModuleNotFound />

  const translate = (key: string) =>
    i18n.t(key, { ns: module.translationNamespace, defaultValue: key })

  return (
    <section aria-labelledby="quiz-title" className="max-w-3xl space-y-6">
      <ModuleSectionLinks module={module} current="quizzes" />
      <div className="space-y-1">
        <p className="text-sm font-semibold text-pine">
          {tGlobal('launcher.types.quiz')}
        </p>
        <h1 id="quiz-title">{translate(quiz.titleKey)}</h1>
        {quiz.descriptionKey && (
          <p className="text-lg text-muted">{translate(quiz.descriptionKey)}</p>
        )}
      </div>
    </section>
  )
}

export function ModuleQuizPage() {
  const { moduleId, quizId } = useParams()
  const module = visibleModules.find((entry) => entry.id === moduleId)

  if (!module || !quizId) return <ModuleNotFound />

  return (
    <ModuleDestinationGate
      module={module}
      destination={{ type: 'quiz', quizId }}
    >
      <QuizRunner module={module} quizId={quizId} />
    </ModuleDestinationGate>
  )
}
