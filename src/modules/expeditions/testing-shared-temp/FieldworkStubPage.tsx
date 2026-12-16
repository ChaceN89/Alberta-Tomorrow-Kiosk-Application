/**
  File: FieldworkStubPage.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Provide a minimal full-screen fieldwork session for testing fieldwork routing and progress.

  Usage:
  - Wrapped by each testing module's fieldwork page with its namespace and visit checkpoint.

  Notes:
  - Visiting the page reaches the checkpoint; every visit publishes a reached event.
  - Real fieldwork supplies its own HUD, so this stub brings its own layout.
  - Copy comes from the module namespace under fieldwork.<fieldworkId>, so one page serves several sessions.
 */

// React
import { useEffect } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { ModuleSectionLinks } from '@/components/modules/ModuleSectionLinks'
import { visibleModules } from '@/modules/registry'
import type {
  ModuleFieldworkProps,
  ModuleTranslationNamespace,
} from '@/modules/types'

type FieldworkStubPageProps = ModuleFieldworkProps & {
  namespace: ModuleTranslationNamespace
  visitedCheckpointId: string // Reached every time the session opens.
}

export function FieldworkStubPage({
  moduleId,
  fieldworkId,
  namespace,
  visitedCheckpointId,
  reachCheckpoint,
}: FieldworkStubPageProps) {
  const { i18n } = useTranslation()
  const { t: tGlobal } = useTranslation('global')
  const t = (key: string) =>
    i18n.t(`fieldwork.${fieldworkId}.${key}`, {
      ns: namespace,
      defaultValue: key,
    })
  const module = visibleModules.find((entry) => entry.id === moduleId)

  useEffect(() => {
    reachCheckpoint(visitedCheckpointId)
  }, [reachCheckpoint, visitedCheckpointId])

  return (
    <main className="grid min-h-dvh place-items-center bg-canvas p-6">
      <section
        aria-labelledby="fieldwork-title"
        className="panel max-w-xl space-y-4 text-center"
      >
        <p className="text-sm font-semibold text-pine">
          {tGlobal('launcher.types.fieldwork')}
        </p>
        <h1 id="fieldwork-title">{t('title')}</h1>
        <p className="text-muted">{t('description')}</p>
        {module && <ModuleSectionLinks module={module} current="fieldwork" />}
      </section>
    </main>
  )
}
