/**
  File: TestingFlightPoiInfo.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show the two Alberta-wide testing points in the Map Info Panel, each with an image to open.

  Usage:
  - Rendered by the map as the infoContent of the northern and southern flight points.

  Notes:
  - The image opens in the shared media viewer, so flying in and viewing it can be tested together.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { PoiInfoImage } from '@/mapping/POIs/poi-components/PoiInfoImage'
import type { ImageMediaAssetDefinition } from '@/modules/types'
import { translateMediaHotspots } from '@/modules/utils/translateMediaHotspots'
import { foxDenFlashlightImage, foxFamilyImage } from '../data/images'

type FlightPoiInfoProps = {
  descriptionKey: string
  image: ImageMediaAssetDefinition & {
    viewer: NonNullable<ImageMediaAssetDefinition['viewer']>
  }
}

function FlightPoiInfo({ descriptionKey, image }: FlightPoiInfoProps) {
  const { i18n } = useTranslation('testing')
  const translate = (key: string) =>
    i18n.t(key, { ns: 'testing', defaultValue: key })

  return (
    <div className="space-y-4">
      <PoiInfoImage
        image={{
          src: image.src,
          alt: translate(image.viewer.alt),
          title: translate(image.viewer.title),
          description: translate(image.viewer.description),
          hotspots: translateMediaHotspots(image.hotspots, translate),
        }}
      />
      <p>{translate(descriptionKey)}</p>
    </div>
  )
}

export function TestingFlightPoiNorthInfo() {
  return (
    <FlightPoiInfo
      descriptionKey="poi.flightNorth.description"
      image={foxFamilyImage}
    />
  )
}

export function TestingFlightPoiSouthInfo() {
  return (
    <FlightPoiInfo
      descriptionKey="poi.flightSouth.description"
      image={foxDenFlashlightImage}
    />
  )
}
