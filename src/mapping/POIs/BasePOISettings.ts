/*
  File: BasePOISettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Register the individual shared base-map POIs in their display order.

  Usage:
  - Add or remove POI imports and list entries here.
  - Consumers access the list, types, and helpers through BasePOIList.

  Notes:
  - Each POI owns its content and presentation in poi-points.
 */

// Localization
import type { ParseKeys } from 'i18next'

// Application code
import type { MapPoiDefinition, MapPoiView } from '@/modules/types'

// Base POI definitions
import { athabascaFallsPoi } from './poi-points/athabascaFalls'
import { banffPoi } from './poi-points/banff'
import { calgaryPoi } from './poi-points/calgary'
import { canmorePoi } from './poi-points/canmore'
import { cypressHillsPoi } from './poi-points/cypressHills'
import { dinosaurProvincialParkPoi } from './poi-points/dinosaurProvincialPark'
import { drumhellerPoi } from './poi-points/drumheller'
import { dunveganPoi } from './poi-points/dunvegan'
import { edmontonPoi } from './poi-points/edmonton'
import { elkIslandPoi } from './poi-points/elkIsland'
import { headSmashedInPoi } from './poi-points/headSmashedIn'
import { jasperPoi } from './poi-points/jasper'
import { lakeLouisePoi } from './poi-points/lakeLouise'
import { lesserSlaveLakePoi } from './poi-points/lesserSlaveLake'
import { oilSandsDiscoveryCentrePoi } from './poi-points/oilSandsDiscoveryCentre'
import { rockyMountainHousePoi } from './poi-points/rockyMountainHouse'
import { watertonLakesPoi } from './poi-points/watertonLakes'
import { woodBuffaloPoi } from './poi-points/woodBuffalo'
import { writingOnStonePoi } from './poi-points/writingOnStone'

export type BasePoiDefinition = Omit<MapPoiDefinition, 'titleKey' | 'view'> & {
  titleKey: ParseKeys<'mapping'>
  view: MapPoiView
}

/*
  Shared base-map POIs in their configured order.
  Add or remove a definition here to include or exclude it from the shared list.
  Module-specific POIs remain in their modules.
 */
export const BASE_POI_LIST = [
  athabascaFallsPoi,
  banffPoi,
  canmorePoi,
  calgaryPoi,
  cypressHillsPoi,
  dinosaurProvincialParkPoi,
  drumhellerPoi,
  dunveganPoi,
  edmontonPoi,
  elkIslandPoi,
  headSmashedInPoi,
  jasperPoi,
  lakeLouisePoi,
  lesserSlaveLakePoi,
  oilSandsDiscoveryCentrePoi,
  rockyMountainHousePoi,
  watertonLakesPoi,
  woodBuffaloPoi,
  writingOnStonePoi,
] as const satisfies readonly BasePoiDefinition[]
