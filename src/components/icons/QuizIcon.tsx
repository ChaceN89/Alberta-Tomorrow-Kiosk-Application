/**
  File: QuizIcon.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render the question-mark icon that stands for quizzes.

  Usage:
  - Place inside a link, button, or heading; the caller supplies any accessible label.

  Notes:
  - Uses the shared outlined, current-color icon style.
 */

// Application code
import { Icon } from './Icon'

type QuizIconProps = {
  className?: string
}

export function QuizIcon({ className = 'size-5' }: QuizIconProps) {
  return (
    <Icon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2 1-1.2 1.8M12 17h.01" />
    </Icon>
  )
}
