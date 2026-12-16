/**
  File: ModuleSectionIcon.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render the icon that stands for each expedition section.

  Usage:
  - Section links, the navbar menu, and the map rail pass a section id and an optional size.

  Notes:
  - Keeping the mapping here means every place that lists sections shows the same icons.
 */

// Application code
import type { ModuleSectionId } from '@/modules/moduleSections'
import { ActivityIcon } from '@/components/icons/ActivityIcon'
import { FieldworkIcon } from '@/components/icons/FieldworkIcon'
import { MapIcon } from '@/components/icons/MapIcon'
import { OverviewIcon } from '@/components/icons/OverviewIcon'
import { QuizIcon } from '@/components/icons/QuizIcon'

type ModuleSectionIconProps = {
  section: ModuleSectionId
  className?: string
}

export function ModuleSectionIcon({
  section,
  className = 'size-5',
}: ModuleSectionIconProps) {
  switch (section) {
    case 'overview':
      return <OverviewIcon className={className} />
    case 'explore':
      return <MapIcon className={className} />
    case 'activity':
      return <ActivityIcon className={className} />
    case 'fieldwork':
      return <FieldworkIcon className={className} />
    case 'quizzes':
      return <QuizIcon className={className} />
  }
}
