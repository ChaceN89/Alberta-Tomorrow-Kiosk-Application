/**
  File: JournalAchievementsPage.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show the journal's achievements page.

  Usage:
  - Rendered by JournalPageContent when the achievements page is active.

  Notes:
  - A placeholder: the page only shows its title until achievements are built.
 */

// Localization
import { useTranslation } from 'react-i18next'

export function JournalAchievementsPage() {
  const { t } = useTranslation('journal')

  return (
    <section aria-labelledby="journal-achievements-title">
      <h3 id="journal-achievements-title" className="text-3xl font-semibold">
        {t('achievements.title')}
      </h3>
    </section>
  )
}
