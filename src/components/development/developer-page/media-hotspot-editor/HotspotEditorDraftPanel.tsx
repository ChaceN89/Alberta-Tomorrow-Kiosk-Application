/**
  File: HotspotEditorDraftPanel.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - List, remove, preview, reset, and copy temporary hotspot drafts.

  Usage:
  - Rendered beside the selected hotspot editor placement surface.

  Notes:
  - The draft data remains owned by MediaHotspotEditor.
 */

// React
import type { MouseEvent } from 'react'

// Localization
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'

// Application code
import { Tooltip } from '@/components/shared/Tooltip'
import type { ImageViewerHotspot } from '@/module-tools/media-viewer/provider/types'
import type { HotspotEditorDraft } from './types'

type HotspotEditorDraftPanelProps = {
  existingHotspots: ImageViewerHotspot[]
  existingIds: string[]
  drafts: HotspotEditorDraft[]
  selectedId: string | null
  copyStatus: 'copied' | 'error' | null
  onReset: () => void
  onSelect: (id: string) => void
  onRemove: (id: string) => void
  onUpdateId: (draftId: string, id: string) => void
  onUpdateJournalDiscoveryId: (
    draftId: string,
    journalDiscoveryId: string,
  ) => void
  onPreview: (event: MouseEvent<HTMLButtonElement>) => void
  onCopy: () => void
}

function getHotspotLocation(
  draft: HotspotEditorDraft,
  t: TFunction<'development'>,
) {
  if (draft.mediaType === 'image') {
    return t('hotspotEditor.imageCoordinates', {
      x: draft.hotspot.position.x.toFixed(3),
      y: draft.hotspot.position.y.toFixed(3),
    })
  }

  if (draft.mediaType === 'message') {
    return t('hotspotEditor.messageCoordinates', {
      x: draft.hotspot.position.x.toFixed(3),
      y: draft.hotspot.position.y.toFixed(3),
    })
  }

  return t('hotspotEditor.modelCoordinates', {
    x: draft.hotspot.position.x.toFixed(3),
    y: draft.hotspot.position.y.toFixed(3),
    z: draft.hotspot.position.z.toFixed(3),
  })
}

function truncateHotspotDescription(description: string) {
  const characters = Array.from(description)
  return characters.length > 50
    ? `${characters.slice(0, 50).join('')}…`
    : description
}

export function HotspotEditorDraftPanel({
  existingHotspots,
  existingIds,
  drafts,
  selectedId,
  copyStatus,
  onReset,
  onSelect,
  onRemove,
  onUpdateId,
  onUpdateJournalDiscoveryId,
  onPreview,
  onCopy,
}: HotspotEditorDraftPanelProps) {
  const { t } = useTranslation('development')
  const idCounts = new Map<string, number>()
  drafts.forEach(({ hotspot }) => {
    const id = hotspot.id.trim()
    idCounts.set(id, (idCounts.get(id) ?? 0) + 1)
  })
  const invalidDraftIds = new Set(
    drafts
      .filter(({ hotspot }) => {
        const id = hotspot.id.trim()
        return !id || idCounts.get(id) !== 1 || existingIds.includes(id)
      })
      .map((draft) => draft.draftId),
  )

  return (
    <div className="panel space-y-3 p-4">
      {existingHotspots.length > 0 && (
        <section className="space-y-2 border-b border-line pb-3">
          <h4 className="font-semibold">
            {t('hotspotEditor.existingHotspotsTitle')}
          </h4>
          <ol className="space-y-1">
            {existingHotspots.map((hotspot, index) => (
              <li
                key={hotspot.id}
                className="space-y-1 rounded-lg border border-line p-2 text-xs"
              >
                <p className="flex flex-wrap items-baseline gap-x-1">
                  <span className="font-semibold">{index + 1}:</span>
                  <code className="break-all">{hotspot.id}</code>
                  {hotspot.journalDiscoveryId && (
                    <span>
                      | {t('hotspotEditor.journalDiscoveryShort')}:{' '}
                      <code className="break-all">
                        {hotspot.journalDiscoveryId}
                      </code>
                    </span>
                  )}
                  {hotspot.checkpointId && (
                    <span>
                      | {t('hotspotEditor.checkpointShort')}:{' '}
                      <code className="break-all">{hotspot.checkpointId}</code>
                    </span>
                  )}
                </p>
                <p className="text-muted">
                  {t('hotspotEditor.positionLabel')}:{' '}
                  {t('hotspotEditor.imageCoordinates', {
                    x: hotspot.position.x.toFixed(3),
                    y: hotspot.position.y.toFixed(3),
                  })}
                </p>
                <p className="text-muted" title={hotspot.description}>
                  {truncateHotspotDescription(hotspot.description)}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}
      <div className="flex items-center justify-between gap-3">
        <h4 className="font-semibold">
          {t('hotspotEditor.pointCount', { count: drafts.length })}
        </h4>
        <button
          type="button"
          className="button-secondary text-sm"
          disabled={drafts.length === 0}
          onClick={onReset}
        >
          {t('hotspotEditor.reset')}
        </button>
      </div>

      {drafts.length === 0 ? (
        <p className="text-sm text-muted">{t('hotspotEditor.empty')}</p>
      ) : (
        <ol className="space-y-2">
          {drafts.map((draft, index) => {
            const idInputId = `hotspot-id-${draft.draftId}`
            const discoveryInputId = `journal-discovery-id-${draft.draftId}`
            const idErrorId = `${idInputId}-error`
            const hasInvalidId = invalidDraftIds.has(draft.draftId)

            return (
              <li
                key={draft.draftId}
                className={`space-y-3 rounded-lg border p-3 ${
                  selectedId === draft.draftId
                    ? 'border-focus bg-canvas'
                    : 'border-line'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    className="min-w-0 flex-1 text-left text-sm"
                    aria-pressed={selectedId === draft.draftId}
                    onClick={() => onSelect(draft.draftId)}
                  >
                    <span className="block font-semibold">
                      {t('hotspotEditor.pointNumber', { number: index + 1 })}
                    </span>
                    <span className="block text-muted">
                      {getHotspotLocation(draft, t)}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="button-secondary shrink-0 text-sm"
                    aria-label={t('hotspotEditor.removePoint', {
                      number: index + 1,
                    })}
                    onClick={() => onRemove(draft.draftId)}
                  >
                    {t('hotspotEditor.remove')}
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label htmlFor={idInputId} className="text-xs font-medium">
                      {t('hotspotEditor.idLabel')}
                    </label>
                    <input
                      id={idInputId}
                      type="text"
                      autoComplete="off"
                      required
                      value={draft.hotspot.id}
                      aria-invalid={hasInvalidId || undefined}
                      aria-describedby={hasInvalidId ? idErrorId : undefined}
                      className="form-control min-h-10 text-sm"
                      onChange={(event) =>
                        onUpdateId(draft.draftId, event.currentTarget.value)
                      }
                    />
                    {hasInvalidId && (
                      <p id={idErrorId} className="text-sm text-red-700">
                        {t('hotspotEditor.uniqueIdRequired')}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1">
                      <label
                        htmlFor={discoveryInputId}
                        className="text-xs font-medium"
                      >
                        {t('hotspotEditor.journalDiscoveryIdLabel')}
                      </label>
                      <Tooltip text={t('hotspotEditor.journalDiscoveryIdHint')}>
                        <button
                          type="button"
                          className="flex size-6 shrink-0 items-center justify-center rounded-full text-xs text-muted hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                          aria-label={t(
                            'hotspotEditor.journalDiscoveryIdHelpLabel',
                          )}
                        >
                          ?
                        </button>
                      </Tooltip>
                    </div>
                    <input
                      id={discoveryInputId}
                      type="text"
                      autoComplete="off"
                      value={draft.hotspot.journalDiscoveryId ?? ''}
                      className="form-control min-h-10 text-sm"
                      onChange={(event) =>
                        onUpdateJournalDiscoveryId(
                          draft.draftId,
                          event.currentTarget.value,
                        )
                      }
                    />
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      )}

      <button type="button" className="button w-full" onClick={onPreview}>
        {t('hotspotEditor.preview')}
      </button>
      <button
        type="button"
        className="button-secondary w-full"
        disabled={drafts.length === 0 || invalidDraftIds.size > 0}
        onClick={onCopy}
      >
        {t('hotspotEditor.copyStructure')}
      </button>
      {copyStatus === 'copied' && (
        <p className="text-sm text-muted" role="status">
          {t('hotspotEditor.structureCopied')}
        </p>
      )}
      {copyStatus === 'error' && (
        <p className="text-sm text-red-700" role="alert">
          {t('hotspotEditor.structureCopyFailed')}
        </p>
      )}
    </div>
  )
}
