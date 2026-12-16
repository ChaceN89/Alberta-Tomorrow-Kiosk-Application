/**
  File: TeacherStudentsSection.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Show the signed-in teacher's linked student accounts.

  Usage:
  - Rendered on the profile page; hidden for non-teacher accounts.

  Notes:
  - Only displays student details available in the teacher's linked roster.
 */

// React
import { useEffect, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import {
  fetchTeacherStudents,
  type TeacherStudent,
} from '@/auth/accountProfileService'
import { useAccountProfile } from '@/auth/useAccountProfile'
import { useAuth } from '@/auth/useAuth'
import { TeacherStudentAvatar } from './TeacherStudentAvatar'

type TeacherStudentsState = {
  username: string | null
  requestKey: number
  status: 'idle' | 'loaded' | 'error'
  students: TeacherStudent[]
}

export function TeacherStudentsSection() {
  const { t } = useTranslation('account')
  const { user } = useAuth()
  const { profile, isLoading: isProfileLoading } = useAccountProfile()
  const username = user?.username ?? null
  const isTeacher = profile?.accountType?.trim().toLowerCase() === 'teacher'
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState<TeacherStudentsState>({
    username: null,
    requestKey: -1,
    status: 'idle',
    students: [],
  })

  useEffect(() => {
    if (!username || !isTeacher) return

    let isCurrent = true

    void fetchTeacherStudents(username)
      .then((students) => {
        if (isCurrent) {
          setState({
            username,
            requestKey: reloadKey,
            status: 'loaded',
            students,
          })
        }
      })
      .catch((error: unknown) => {
        console.error('Failed to load the teacher student list.', error)
        if (isCurrent) {
          setState({
            username,
            requestKey: reloadKey,
            status: 'error',
            students: [],
          })
        }
      })

    return () => {
      isCurrent = false
    }
  }, [isTeacher, reloadKey, username])

  if (!user || isProfileLoading || !isTeacher) return null

  const isCurrentState =
    state.username === username && state.requestKey === reloadKey
  const isLoading = !isCurrentState
  const hasError = isCurrentState && state.status === 'error'
  const students =
    isCurrentState && state.status === 'loaded' ? state.students : []

  return (
    <section
      aria-labelledby="teacher-students-heading"
      className="panel space-y-4"
    >
      <header className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="space-y-1">
          <h2 id="teacher-students-heading">{t('teacherStudents.title')}</h2>
          <p className="text-sm text-muted">
            {t('teacherStudents.description')}
          </p>
        </div>
        {!isLoading && !hasError && (
          <p className="text-sm font-semibold text-muted">
            {t('teacherStudents.count', { count: students.length })}
          </p>
        )}
      </header>

      {isLoading && (
        <p role="status" className="text-muted">
          {t('teacherStudents.loading')}
        </p>
      )}
      {hasError && (
        <div role="alert" className="space-y-2">
          <p className="text-sm text-red-700">
            {t('teacherStudents.loadError')}
          </p>
          <button
            type="button"
            className="button-secondary"
            onClick={() => setReloadKey((key) => key + 1)}
          >
            {t('teacherStudents.retry')}
          </button>
        </div>
      )}
      {!isLoading && !hasError && students.length === 0 && (
        <p className="text-muted">{t('teacherStudents.empty')}</p>
      )}
      {!isLoading && !hasError && students.length > 0 && (
        <div
          role="region"
          aria-label={t('teacherStudents.tableLabel')}
          className="overflow-x-auto rounded-lg border border-line"
          tabIndex={0}
        >
          <table className="w-full min-w-160 text-left text-sm">
            <caption className="sr-only">
              {t('teacherStudents.tableLabel')}
            </caption>
            <thead className="border-b border-line bg-canvas text-muted">
              <tr>
                <th
                  scope="col"
                  aria-label={t('teacherStudents.avatarColumnLabel')}
                  className="w-16 px-4 py-3"
                />
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t('teacherStudents.name')}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t('teacherStudents.username')}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t('teacherStudents.email')}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t('teacherStudents.points')}
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const name = [student.firstName, student.lastName]
                  .filter((part): part is string => Boolean(part))
                  .join(' ')
                const displayName = name || student.username

                return (
                  <tr
                    key={student.username}
                    className="border-b border-line last:border-b-0"
                  >
                    <td className="px-4 py-2">
                      <TeacherStudentAvatar
                        key={`${student.username}:${student.avatarKey ?? ''}`}
                        avatarKey={student.avatarKey}
                        name={displayName}
                      />
                    </td>
                    <th scope="row" className="px-4 py-3 font-semibold">
                      {displayName}
                    </th>
                    <td className="break-all px-4 py-3">{student.username}</td>
                    <td className="break-all px-4 py-3">
                      {student.email ?? t('teacherStudents.notAvailable')}
                    </td>
                    <td className="px-4 py-3">
                      {student.points ?? t('teacherStudents.notAvailable')}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
