/**
  File: useTutorialAnchorMeasurement.ts | Author: Chace Nielson
  Date Created: Nov 5, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Measure a tutorial popup and its anchor as the page layout changes.

  Usage:
  - Supply an anchor key, selector, and popup ref to an anchored tutorial.

  Notes:
  - A layout key can follow transitions for a bounded time after a layout change.
 */

// Application code
import {
  useAnchorMeasurement,
  type AnchorMeasurement,
  type UseAnchorMeasurementOptions,
} from '@/components/overlays/useAnchorMeasurement'

export type TutorialAnchorMeasurement = AnchorMeasurement
export type UseTutorialAnchorMeasurementOptions = UseAnchorMeasurementOptions

export function useTutorialAnchorMeasurement({
  ...options
}: UseTutorialAnchorMeasurementOptions) {
  return useAnchorMeasurement(options)
}
