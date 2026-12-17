/**
  File: QuizIcon.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Render the quiz icon: a lightbulb between a checkmark and a cross.

  Usage:
  - Place inside a link, button, or heading; the caller supplies any accessible label.

  Notes:
  - Uses the shared outlined, current-color icon style; distinct from the question-mark help icon.
 */

// Application code
import { Icon } from './Icon'

type QuizIconProps = {
  className?: string
}

export function QuizIcon({ className = 'size-5' }: QuizIconProps) {
  return (
    <Icon className={className}>
      <path d="M12 4a3.7 3.7 0 0 0-2.1 6.8c.3.2.5.6.5 1V13h3.2v-1.2c0-.4.2-.8.5-1A3.7 3.7 0 0 0 12 4ZM10.5 16h3M11 19.5h2" />
      <path d="m2 11.5 1.7 1.7L6.8 9.8M17.5 10l4 4M21.5 10l-4 4" />
    </Icon>
  )
}
