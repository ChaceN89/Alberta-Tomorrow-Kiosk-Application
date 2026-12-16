/**
  File: TeacherStudentAvatar.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Resolve and display a linked student's avatar with a default fallback.

  Usage:
  - Rendered in the avatar column of the teacher student table.

  Notes:
  - Avatar URLs are temporary and fetched only when a custom avatar is present.
 */

// React
import { useEffect, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { fetchProfileAvatarUrl } from '@/auth/accountProfileService'

const DEFAULT_AVATAR_URL = '/default-avatar.png'

type TeacherStudentAvatarProps = {
  avatarKey: string | null
  name: string
}

export function TeacherStudentAvatar({
  avatarKey,
  name,
}: TeacherStudentAvatarProps) {
  const { t } = useTranslation('account')
  const [avatarUrl, setAvatarUrl] = useState(DEFAULT_AVATAR_URL)
  const [hasImageError, setHasImageError] = useState(false)

  useEffect(() => {
    if (!avatarKey) return

    let isCurrent = true
    void fetchProfileAvatarUrl(avatarKey)
      .then((url) => {
        if (isCurrent) setAvatarUrl(url)
      })
      .catch((error: unknown) => {
        console.error('Failed to load a linked student avatar.', error)
      })

    return () => {
      isCurrent = false
    }
  }, [avatarKey])

  return (
    <img
      src={hasImageError ? DEFAULT_AVATAR_URL : avatarUrl}
      alt={t('teacherStudents.avatarAlt', { name })}
      className="size-10 rounded-full border border-line object-cover"
      referrerPolicy="no-referrer"
      onError={() => {
        if (!hasImageError) {
          console.error('Failed to display a linked student avatar.')
          setHasImageError(true)
        }
      }}
    />
  )
}
