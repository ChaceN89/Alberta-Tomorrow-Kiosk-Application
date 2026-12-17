/**
  File: ActivityPage.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - The ordered testing module's activity page: the media samples that unlock its first quiz.

  Usage:
  - Lazy-loaded as the ordered module's activity page; locked until fieldwork is visited.

  Notes:
  - The map-area objectives unlock this page; the shared sampler does the work.
 */

// Application code
import type { ModuleActivityProps } from '@/modules/types'
import { SamplerActivityPage } from '../../testing-shared-temp/SamplerActivityPage'

export default function OrderedActivity(props: ModuleActivityProps) {
  return <SamplerActivityPage {...props} namespace="testingOrdered" />
}
