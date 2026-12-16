/**
  File: useRegistrationSchoolLookup.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Load school suggestions and school-specific teacher suggestions.

  Usage:
  - Used by the registration profile fields.

  Notes:
  - Lookups are read-only and can be retried independently.
 */

// React
import { useEffect, useMemo, useState } from 'react'

// Application code
import { fetchRegistrationTeachers } from '@/auth/teacherDirectoryService'
import type { RegistrationTeacher } from '../types'
import type { RegistrationAutocompleteOption } from '../RegistrationAutocompleteField'

type UseRegistrationSchoolLookupOptions = {
  isSchoolAccount: boolean
  isStudent: boolean
  school: string
}

type TeacherLookupResult = {
  school: string
  attempt: number
  status: 'ready' | 'error'
  teachers: RegistrationTeacher[]
}

export function useRegistrationSchoolLookup({
  isSchoolAccount,
  isStudent,
  school,
}: UseRegistrationSchoolLookupOptions) {
  const [schoolOptions, setSchoolOptions] = useState<
    RegistrationAutocompleteOption[]
  >([])
  const [schoolCatalogStatus, setSchoolCatalogStatus] = useState<
    'loading' | 'ready' | 'error'
  >('loading')
  const [schoolCatalogAttempt, setSchoolCatalogAttempt] = useState(0)
  const schoolNames = useMemo(
    () => new Set(schoolOptions.map((option) => option.value)),
    [schoolOptions],
  )
  const hasSelectedSchool = schoolNames.has(school)
  const [teacherLookupResult, setTeacherLookupResult] =
    useState<TeacherLookupResult | null>(null)
  const [teacherLookupAttempt, setTeacherLookupAttempt] = useState(0)
  const currentTeacherLookup =
    isStudent &&
    hasSelectedSchool &&
    teacherLookupResult?.school === school &&
    teacherLookupResult.attempt === teacherLookupAttempt
      ? teacherLookupResult
      : null
  const teacherLookupStatus =
    !isStudent || !hasSelectedSchool
      ? 'idle'
      : (currentTeacherLookup?.status ?? 'loading')
  const teachers =
    currentTeacherLookup?.status === 'ready'
      ? currentTeacherLookup.teachers
      : []

  useEffect(() => {
    if (!isSchoolAccount) return

    let isCurrentRequest = true
    import('../data/albertaSchoolOptions')
      .then(({ ALBERTA_SCHOOL_OPTIONS }) => {
        if (!isCurrentRequest) return
        setSchoolOptions(
          [...new Set(ALBERTA_SCHOOL_OPTIONS)].map((schoolName) => ({
            value: schoolName,
            label: schoolName,
          })),
        )
        setSchoolCatalogStatus('ready')
      })
      .catch((error: unknown) => {
        if (!isCurrentRequest) return
        console.error('Failed to load registration school suggestions.', error)
        setSchoolCatalogStatus('error')
      })

    return () => {
      isCurrentRequest = false
    }
  }, [isSchoolAccount, schoolCatalogAttempt])

  useEffect(() => {
    if (!isStudent || !hasSelectedSchool) return

    let isCurrentRequest = true
    fetchRegistrationTeachers(school)
      .then((schoolTeachers) => {
        if (!isCurrentRequest) return
        setTeacherLookupResult({
          school,
          attempt: teacherLookupAttempt,
          status: 'ready',
          teachers: schoolTeachers,
        })
      })
      .catch((error: unknown) => {
        if (!isCurrentRequest) return
        console.error('Failed to load registration teacher suggestions.', error)
        setTeacherLookupResult({
          school,
          attempt: teacherLookupAttempt,
          status: 'error',
          teachers: [],
        })
      })

    return () => {
      isCurrentRequest = false
    }
  }, [school, hasSelectedSchool, isStudent, teacherLookupAttempt])

  const retrySchoolCatalog = () => {
    setSchoolCatalogStatus('loading')
    setSchoolCatalogAttempt((attempt) => attempt + 1)
  }

  const retryTeacherLookup = () => {
    setTeacherLookupAttempt((attempt) => attempt + 1)
  }

  return {
    schoolOptions,
    schoolCatalogStatus,
    hasSelectedSchool,
    teachers,
    teacherLookupStatus,
    retrySchoolCatalog,
    retryTeacherLookup,
  }
}
