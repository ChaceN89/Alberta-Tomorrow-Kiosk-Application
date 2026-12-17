/**
  File: banff.tsx | Author: Chace Nielson
  Date Created: Nov 7, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define the Banff base-map POI and its image and video information content.

  Usage:
  - Included in the base POI list.

  Notes:
  - Coordinates use longitude, latitude order.
 */

// Assets
import banffLandscapeSrc from '@/mapping/assets/banff-landscape.jpg'
import banffVideoSrc from '@/mapping/assets/banff-bow-falls.mp4?url'
import banffVideoPoster from '@/mapping/assets/banff-bow-falls-poster.jpg'

// Application code
import { BasePoiInfoContent } from '../poi-components/BasePoiInfoContent'
import type {
  MapPoiDefinition,
  TrackMediaAssetDefinition,
} from '@/modules/types'
import { defineImageMediaAsset } from '@/modules/defineImageMediaAsset'

//The POI Content
export const banffPoi = {
  id: 'banff',
  flyoverPoiFov: 55,
  titleKey: 'view.defaultPois.banff',
  iconCategory: 'community',
  coordinates: [-115.5708, 51.1784],
  view: {
    center: [-115.5708, 51.1784],
    zoom: 12,
    pitch: 65,
    bearing: -20,
  },
  infoContent: BanffInfoContent,
} as const satisfies MapPoiDefinition

// Specific Video tracj for this POI
export const banffLandscape = defineImageMediaAsset({
  type: 'image',
  src: banffLandscapeSrc,
  viewer: {
    title: 'view.defaultPoiInfo.banff.imageAlt',
    description: 'view.defaultPoiInfo.banff.description',
    alt: 'view.defaultPoiInfo.banff.imageAlt',
  },
})

export const banffDirectVideoAsset = {
  type: 'track',
  track: {
    type: 'video',
    id: 'default-poi-banff-video',
    src: banffVideoSrc,
    coverArt: banffVideoPoster,
    title: 'Bow Falls',
    subtitle: 'Banff, Alberta',
    translation: {
      namespace: 'mapping',
      titleKey: 'view.defaultPoiVideos.banff.title',
      subtitleKey: 'view.defaultPoiVideos.banff.subtitle',
    },
  },
} satisfies TrackMediaAssetDefinition

// the content component for the Banff POI - displays i nthe map info popup
// can be specialized for thei sPOI instead of using the generic BasePoiInfoContent component
function BanffInfoContent() {
  return (
    <BasePoiInfoContent
      descriptionKey="view.defaultPoiInfo.banff.description"
      image={banffLandscape}
      videoTrack={banffDirectVideoAsset}
    />
  )
}
