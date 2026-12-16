/**
  File: HotspotEditorGuidance.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show the selected media definition and hotspot editing guidance.

  Usage:
  - Rendered beneath the media hotspot editor.

  Notes:
  - Sample assets are listed here without creating an application-wide registry.
 */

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
  const sourceFile =
    mediaType === 'image'
      ? 'EditorImage import in media-hotspot-editor/editorMedia.ts'
      : mediaType === 'message'
        ? 'EditorMessage import in media-hotspot-editor/editorMedia.ts'
        : 'EditorModel import in media-hotspot-editor/editorMedia.ts'
  const sourceDescription =
    mediaType === 'image'
      ? 'Copy hotspots to the root of the image definition imported as EditorImage. Follow that import to find its source file.'
      : mediaType === 'message'
        ? 'Copy hotspots into the content of the message definition imported as EditorMessage. The x/y positions are normalized to the message paper and do not change its text.'
        : "Copy hotspots into the content of the model definition imported as EditorModel. Positions use the model's original local units before viewer scaling."

  return (
    <aside className="panel space-y-2 p-4">
      <h4 className="font-semibold">Where the active sample is selected</h4>
      <code className="block overflow-x-auto rounded-md bg-canvas p-2 text-sm">
        {sourceFile}
      </code>
      <p className="text-sm text-muted">{sourceDescription}</p>
      <h4 className="font-semibold">To switch the sample media</h4>
      <code className="block overflow-x-auto rounded-md bg-canvas p-2 text-sm">
        src/components/development/developer-page/media-hotspot-editor/editorMedia.ts
      </code>
      <p className="text-sm text-muted">
        Change the source file or exported asset on the matching import line and
        keep its EditorImage, EditorMessage, or EditorModel alias. If the asset
        comes from another module, update that type's translation namespace in
        this file. The editor code does not need other changes.
      </p>
      <p className="text-sm text-muted">
        Image hotspots go on the image definition. Message and model hotspots go
        inside the definition's content object. Add each hotspot description key
        to both English and French locale files.
      </p>
      <p className="text-sm text-muted">
        Use the optional Journal discovery ID field only for hotspots that
        should save a journal bullet when hovered or selected. The ID is copied
        with the hotspot; discoveries are separate from main expedition
        checkpoints and do not affect expedition completion.
      </p>
      <pre className="overflow-x-auto rounded-md bg-canvas p-3 text-xs">
        <code>{hotspotStructure}</code>
      </pre>
    </aside>
  )
}
