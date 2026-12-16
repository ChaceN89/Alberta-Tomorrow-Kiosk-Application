/**
  File: MediaHotspotEditor.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Compose the multi-media hotspot setup experience for developers.

  Usage:
  - Rendered in the development page's media viewer testing section.

  Notes:
  - Draft state and media-specific coordinates are managed by its local hook.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import {
  ImageHotspotEditorStage,
  MessageHotspotEditorStage,
  ModelHotspotEditorStage,
} from './media-hotspot-editor/MediaHotspotEditorStages'
import { HotspotEditorDraftPanel } from './media-hotspot-editor/HotspotEditorDraftPanel'
import { HotspotEditorGuidance } from './media-hotspot-editor/HotspotEditorGuidance'
import { HotspotEditorMediaSelector } from './media-hotspot-editor/HotspotEditorMediaSelector'
import { useMediaHotspotEditor } from './media-hotspot-editor/useMediaHotspotEditor'

export function MediaHotspotEditor() {
  const { t } = useTranslation('development')
  const {
    mediaType,
    drafts,
    selectedId,
    copyStatus,
    imageSrc,
    imageAlt,
    existingImageHotspots,
    existingIds,
    imageHotspots,
    messageHotspots,
    messageContent,
    modelContent,
    hotspotStructure,
    placementInstructions,
    setSelectedId,
    addImageHotspot,
    addMessageHotspot,
    addModelHotspot,
    updateDraftId,
    updateJournalDiscoveryId,
    changeMediaType,
    resetDrafts,
    removeDraft,
    copyHotspotStructure,
    openPreview,
  } = useMediaHotspotEditor()

  return (
    <section
      aria-labelledby="developer-hotspot-editor-title"
      className="space-y-4"
    >
      <div className="space-y-2">
        <h3
          id="developer-hotspot-editor-title"
          className="text-xl font-semibold"
        >
          {t('hotspotEditor.title')}
        </h3>
        <p className="text-muted">{t('hotspotEditor.description')}</p>
        <p className="text-sm text-muted">
          {t('hotspotEditor.temporaryNotice')}
        </p>
      </div>

      <HotspotEditorMediaSelector
        mediaType={mediaType}
        onChange={changeMediaType}
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)]">
        <div>
          <p className="mb-3 text-sm text-muted">{placementInstructions}</p>
          {mediaType === 'image' && (
            <ImageHotspotEditorStage
              src={imageSrc}
              alt={imageAlt}
              existingHotspots={existingImageHotspots}
              hotspots={imageHotspots}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onAdd={addImageHotspot}
            />
          )}
          {mediaType === 'message' && (
            <MessageHotspotEditorStage
              content={messageContent}
              hotspots={messageHotspots}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onAdd={addMessageHotspot}
            />
          )}
          {mediaType === 'model' && (
            <ModelHotspotEditorStage
              content={modelContent}
              onAdd={addModelHotspot}
            />
          )}
        </div>

        <HotspotEditorDraftPanel
          existingHotspots={mediaType === 'image' ? existingImageHotspots : []}
          existingIds={existingIds}
          drafts={drafts}
          selectedId={selectedId}
          copyStatus={copyStatus}
          onReset={resetDrafts}
          onSelect={setSelectedId}
          onRemove={removeDraft}
          onUpdateId={updateDraftId}
          onUpdateJournalDiscoveryId={updateJournalDiscoveryId}
          onPreview={openPreview}
          onCopy={copyHotspotStructure}
        />
      </div>

      <HotspotEditorGuidance
        mediaType={mediaType}
        hotspotStructure={hotspotStructure}
      />
    </section>
  )
}
