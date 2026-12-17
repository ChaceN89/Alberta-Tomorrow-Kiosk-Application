/**
  File: ModuleLauncherSections.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Lay out a module's destinations as rows in one box (two columns on wide screens): explore, activity, fieldwork, then quizzes.

  Usage:
  - Rendered by ModuleOverview, the expedition launcher.

  Notes:
  - Rows are built from the module definition, so a module only shows what it defines.
  - Each row shows its own name and description; the map and activity fall back to generic names.
  - The map and activity wait for the module's assets; quizzes and fieldwork do not.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type { LearningModule } from '@/modules/types'
import { getModuleSectionStatus } from '@/modules/moduleSectionStatus'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { LauncherItem, LauncherList } from './LauncherItem'

type ModuleLauncherSectionsProps = {
  module: LearningModule
  isReady: boolean
}

export function ModuleLauncherSections({
  module,
  isReady,
}: ModuleLauncherSectionsProps) {
  const { t, i18n } = useTranslation('global')
  const { isCheckpointReached } = useExpeditionProgress()
  const isReached = (id: string) => isCheckpointReached(module.id, id)
  const getSectionProgress = (section: 'explore' | 'activity') =>
    getModuleSectionStatus(module, section, isReached).progress
  // Every single-checkpoint destination shows its zero-or-one data count.
  const getDoneProgress = (checkpointId?: string) =>
    checkpointId
      ? { done: isReached(checkpointId) ? 1 : 0, total: 1 }
      : undefined
  const translate = (key: string) =>
    i18n.t(key, { ns: module.translationNamespace, defaultValue: key })
  const translateOptional = (key?: string) => (key ? translate(key) : undefined)
  const quizzes = module.quizzes ?? []
  const fieldwork = module.fieldwork ?? []
  const hasNothing =
    !module.map && !module.activityPage && !quizzes.length && !fieldwork.length

  if (hasNothing) {
    return <p className="text-muted">{t('launcher.empty')}</p>
  }

  return (
    <LauncherList singleColumn>
      {module.map && (
        <LauncherItem
          module={module}
          type="explore"
          title={
            translateOptional(module.map.info?.titleKey) ??
            t('sections.explore')
          }
          description={translateOptional(module.map.info?.descriptionKey)}
          destination={{ type: 'explore' }}
          progress={getSectionProgress('explore')}
          isReady={isReady}
        />
      )}
      {module.activityPage && (
        <LauncherItem
          module={module}
          type="activity"
          title={
            translateOptional(module.activityInfo?.titleKey) ??
            t('sections.activity')
          }
          description={translateOptional(module.activityInfo?.descriptionKey)}
          destination={{ type: 'activity' }}
          progress={getSectionProgress('activity')}
          isReady={isReady}
        />
      )}
      {fieldwork.map((item) => (
        <LauncherItem
          key={item.id}
          module={module}
          type="fieldwork"
          title={translate(item.titleKey)}
          description={translateOptional(item.descriptionKey)}
          destination={{ type: 'fieldwork', fieldworkId: item.id }}
          progress={getDoneProgress(item.completionCheckpointId)}
          isReady
        />
      ))}
      {quizzes.map((quiz) => (
        <LauncherItem
          key={quiz.id}
          module={module}
          type="quiz"
          title={translate(quiz.titleKey)}
          description={translateOptional(quiz.descriptionKey)}
          destination={{ type: 'quiz', quizId: quiz.id }}
          progress={getDoneProgress(quiz.passCheckpointId)}
          isReady
        />
      ))}
    </LauncherList>
  )
}
