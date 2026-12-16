/**
  File: HotspotEditorGuidance.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Show the selected media definition and hotspot editing guidance.

  Usage:
  - Rendered beneath the media hotspot editor.

  Notes:
  - Sample assets are listed here without creating an application-wide registry.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type { HotspotEditorMediaType } from './types'

type HotspotEditorGuidanceProps = {
  mediaType: HotspotEditorMediaType
  hotspotStructure: string
}

export function HotspotEditorGuidance({
  mediaType,
  hotspotStructure,
}: HotspotEditorGuidanceProps) {
  const { t } = useTranslation('development')
  const sourceFile =
    mediaType === 'image'
      ? t('hotspotEditor.sourceFiles.image')
      : mediaType === 'message'
        ? t('hotspotEditor.sourceFiles.message')
        : t('hotspotEditor.sourceFiles.model')
  const sourceDescription =
    mediaType === 'image'
      ? t('hotspotEditor.sourceDescriptions.image')
      : mediaType === 'message'
        ? t('hotspotEditor.sourceDescriptions.message')
        : t('hotspotEditor.sourceDescriptions.model')

  return (
    <aside className="panel space-y-2 p-4">
      <h4 className="font-semibold">{t('hotspotEditor.sourceTitle')}</h4>
      <code className="block overflow-x-auto rounded-md bg-canvas p-2 text-sm">
        {sourceFile}
      </code>
      <p className="text-sm text-muted">{sourceDescription}</p>
      <h4 className="font-semibold">{t('hotspotEditor.previewSourceTitle')}</h4>
      <code className="block overflow-x-auto rounded-md bg-canvas p-2 text-sm">
        {t('hotspotEditor.previewSourceFile')}
      </code>
      <p className="text-sm text-muted">
        {t('hotspotEditor.previewSourceDescription')}
      </p>
      <p className="text-sm text-muted">
        {t('hotspotEditor.mediaInstructions')}
      </p>
      <p className="text-sm text-muted">
        {t('hotspotEditor.journalDiscoveryInstructions')}
      </p>
      <pre className="overflow-x-auto rounded-md bg-canvas p-3 text-xs">
        <code>{hotspotStructure}</code>
      </pre>
    </aside>
  )
}
