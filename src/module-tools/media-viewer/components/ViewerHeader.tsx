/**
  File: ViewerHeader.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Show the viewer's title, description, and close button in one compact header.

  Usage:
  - Rendered at the top of every viewer by MediaViewerDialog.

  Notes:
  - The title element's id labels the dialog.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { CloseButton } from '@/components/shared/CloseButton'

type ViewerHeaderProps = {
  title: string
  description?: string
  titleId: string
  onClose: () => void
}

export function ViewerHeader({
  title,
  description,
  titleId,
  onClose,
}: ViewerHeaderProps) {
  const { t } = useTranslation('moduleTools')

  return (
    <header className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-4 py-3 md:px-6">
      <div className="min-w-0">
        <h2 id={titleId} className="text-xl font-semibold">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-muted">{description}</p>
        )}
      </div>
      <CloseButton label={t('mediaViewer.close')} onClick={onClose} />
    </header>
  )
}
