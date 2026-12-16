/**
  File: ModuleSectionIndexPage.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Open a module's only quiz or fieldwork session directly, or list them when there are several.

  Usage:
  - Rendered by /expeditions/:moduleId/quizzes and /expeditions/:moduleId/field-work.

  Notes:
  - The list uses the launcher rows, so names, descriptions, and locks match the expedition page.
  - The list spans the full page width.
  - Modules without any item of that kind show the shared not-found state.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Navigate, useParams } from 'react-router-dom'

// Application code
import { LauncherItem, LauncherList } from '@/components/modules/LauncherItem'
import { ModuleNotFound } from '@/components/modules/ModuleNotFound'
import { ModuleSectionLinks } from '@/components/modules/ModuleSectionLinks'
import { visibleModules } from '@/modules/registry'
import { getDestinationPath } from '@/modules/routes'
import type { ModuleDestination } from '@/modules/destination'

type ModuleSectionIndexPageProps = {
  kind: 'quiz' | 'fieldwork'
}

type IndexItem = {
  id: string
  titleKey: string
  descriptionKey?: string
  destination: ModuleDestination
}

export function ModuleSectionIndexPage({ kind }: ModuleSectionIndexPageProps) {
  const { moduleId } = useParams()
  const { t, i18n } = useTranslation('global')
  const module = visibleModules.find((entry) => entry.id === moduleId)

  const items: IndexItem[] = !module
    ? []
    : kind === 'quiz'
      ? (module.quizzes ?? []).map((quiz) => ({
          id: quiz.id,
          titleKey: quiz.titleKey,
          descriptionKey: quiz.descriptionKey,
          destination: { type: 'quiz', quizId: quiz.id },
        }))
      : (module.fieldwork ?? []).map((entry) => ({
          id: entry.id,
          titleKey: entry.titleKey,
          descriptionKey: entry.descriptionKey,
          destination: { type: 'fieldwork', fieldworkId: entry.id },
        }))

  if (!module || items.length === 0) return <ModuleNotFound />

  // A single item opens directly; the item's own page handles any lock.
  if (items.length === 1) {
    return (
      <Navigate
        to={getDestinationPath(module.id, items[0].destination)}
        replace
      />
    )
  }

  const translate = (key: string) =>
    i18n.t(key, { ns: module.translationNamespace, defaultValue: key })

  return (
    <section aria-labelledby="section-index-title" className="space-y-6">
      <ModuleSectionLinks
        module={module}
        current={kind === 'quiz' ? 'quizzes' : 'fieldwork'}
      />
      <h1 id="section-index-title">
        {t(
          kind === 'quiz'
            ? 'launcher.quizListTitle'
            : 'launcher.fieldworkListTitle',
        )}
      </h1>
      <LauncherList>
        {items.map((item) => (
          <LauncherItem
            key={item.id}
            module={module}
            type={kind}
            title={translate(item.titleKey)}
            description={
              item.descriptionKey ? translate(item.descriptionKey) : undefined
            }
            destination={item.destination}
            isReady
          />
        ))}
      </LauncherList>
    </section>
  )
}
