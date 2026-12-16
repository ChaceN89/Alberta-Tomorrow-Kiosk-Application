/**
  File: BasePoiInfoContent.tsx | Author: Chace Nielson
  Date Created: Nov 7, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render the standard description, optional image, and optional video for a base-map POI.
  - used for componet with simple infoamtion - customer POI won't use this component.

  Usage:
  - Composed by individual POI info-content components in the poi-points folder.

  Notes:
  - POIs with specialized content define their own component instead.
  - Images open in the media viewer without recording checkpoints.
 */

// Localization
import { useTranslation } from 'react-i18next'
import type { ParseKeys } from 'i18next'

// Application code
import { TrackPlayButton } from '@/module-tools/media-player/components/TrackPlayButton'
import type {
  ImageMediaAssetDefinition,
  TrackMediaAssetDefinition,
} from '@/modules/types'
import { translateMediaHotspots } from '@/modules/utils/translateMediaHotspots'
import { PoiInfoImage } from './PoiInfoImage'

type BasePoiImageAssetDefinition = ImageMediaAssetDefinition & {
  viewer: NonNullable<ImageMediaAssetDefinition['viewer']>
}

type BasePoiInfoContentProps = {
  descriptionKey?: ParseKeys<'mapping'>
  image?: BasePoiImageAssetDefinition
  videoTrack?: TrackMediaAssetDefinition
}

export function BasePoiInfoContent({
  descriptionKey,
  image,
  videoTrack,
}: BasePoiInfoContentProps) {
  const { t, i18n } = useTranslation('mapping')
  const translate = (key: string) =>
    i18n.t(key, { ns: 'mapping', defaultValue: key })

  return (
    <div className="space-y-4">
      {image && (
        <PoiInfoImage
          image={{
            src: image.src,
            alt: translate(image.viewer.alt),
            title: translate(image.viewer.title),
            description: translate(image.viewer.description),
            hotspots: translateMediaHotspots(image.hotspots, translate),
          }}
        />
      )}
      <p>{t(descriptionKey ?? 'view.defaultPoiInfo.genericDescription')}</p>
      {videoTrack && <TrackPlayButton track={videoTrack.track} />}
    </div>
  )
}
