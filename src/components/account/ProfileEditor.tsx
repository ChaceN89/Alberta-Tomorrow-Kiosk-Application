/**
  File: ProfileEditor.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Reserve the profile editing control for a future editor flow.

  Usage:
  - Rendered by ProfileInfoSection beside the account actions.

  Notes:
  - Editing remains disabled until profile updates are implemented.
 */

// Localization
import { useTranslation } from 'react-i18next'

export function ProfileEditor() {
  const { t } = useTranslation('account')

  return (
    <button type="button" className="button-secondary" disabled>
      {t('profile.editComingSoon')}
    </button>
  )
}
