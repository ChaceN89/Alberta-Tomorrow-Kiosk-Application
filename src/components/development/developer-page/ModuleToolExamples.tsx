/**
  File: ModuleToolExamples.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Group one working example section for each shared module tool.

  Usage:
  - Rendered by DeveloperPage in its Examples tab.

  Notes:
  - Keep each tool's example implementation in its own component.
 */

// Application code
import { CheckpointExamples } from './CheckpointExamples'
import { MapInfoPanelExample } from './MapInfoPanelExample'
import { FlashlightImageFinderExample } from './FlashlightImageFinderExample'
import { MediaPlayerExamples } from './MediaPlayerExamples'
import { MediaViewerExamples } from './MediaViewerExamples'

export function ModuleToolExamples() {
  return (
    <div className="space-y-10">
      <CheckpointExamples />
      <MediaViewerExamples />
      <MediaPlayerExamples />
      <FlashlightImageFinderExample />
      <MapInfoPanelExample />
    </div>
  )
}
