/**
  File: dinosaurProvincialPark.tsx | Author: Chace Nielson
  Date Created: Nov 7, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define Dinosaur Provincial Park and its image information content.

  Usage:
  - Included in the base POI list.

  Notes:
  - Coordinates use longitude, latitude order.
 */

// Assets
import dinosaurBadlandsSrc from '@/mapping/assets/dinosaur-badlands.jpg'

// Application code
import { BasePoiInfoContent } from '../poi-components/BasePoiInfoContent'
import type { MapPoiDefinition } from '@/modules/types'
import { defineImageMediaAsset } from '@/modules/defineImageMediaAsset'

export const dinosaurProvincialParkPoi = {
  id: 'dinosaurProvincialPark',
  flyoverPoiFov: 60,
  titleKey: 'view.defaultPois.dinosaurProvincialPark',
  iconCategory: 'naturalPlace',
  coordinates: [-111.528, 50.7566],
  view: {
    center: [-111.528, 50.7566],
    zoom: 12,
    pitch: 65,
    bearing: 0,
  },
  infoContent: DinosaurProvincialParkInfoContent,
} as const satisfies MapPoiDefinition

export const dinosaurBadlandsImage = defineImageMediaAsset({
  type: 'image',
  src: dinosaurBadlandsSrc,
  viewer: {
    title: 'view.defaultPoiInfo.dinosaurProvincialPark.imageAlt',
    description: 'view.defaultPoiInfo.dinosaurProvincialPark.description',
    alt: 'view.defaultPoiInfo.dinosaurProvincialPark.imageAlt',
  },
})

function DinosaurProvincialParkInfoContent() {
  return (
    <BasePoiInfoContent
      descriptionKey="view.defaultPoiInfo.dinosaurProvincialPark.description"
      image={dinosaurBadlandsImage}
    />
  )
}
