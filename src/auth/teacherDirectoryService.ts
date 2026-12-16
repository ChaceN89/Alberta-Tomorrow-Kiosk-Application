/**
  File: teacherDirectoryService.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Read teacher suggestions for a selected school from the shared API.

  Usage:
  - Called by the registration preview after a school is selected.

  Notes:
  - Uses the same read-only directory endpoint as abc-ui registration.
 */

// Amplify
import { get } from 'aws-amplify/api'

// Application code
import type { RegistrationTeacher } from '@/components/register/types'

type JsonRecord = Record<string, unknown>

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function getStringAttribute(record: JsonRecord, key: string): string | null {
  const attribute = record[key]
  if (!isRecord(attribute) || typeof attribute.S !== 'string') return null

  const value = attribute.S.trim()
  return value && value !== 'null' ? value : null
}

export async function fetchRegistrationTeachers(
  school: string,
): Promise<RegistrationTeacher[]> {
  const response = await get({
    apiName: 'api',
    path: `/teachers/${encodeURIComponent(school)}`,
  }).response
  const data: unknown = await response.body.json()
  if (!isRecord(data) || !Array.isArray(data.Items)) {
    throw new Error('The teacher directory response is invalid.')
  }

  const teachers = data.Items.map((item): RegistrationTeacher => {
    if (!isRecord(item)) {
      throw new Error('The teacher directory contains an invalid entry.')
    }

    const firstName = getStringAttribute(item, 'firstname')
    const lastName = getStringAttribute(item, 'lastname')
    const username = getStringAttribute(item, 'UserName')
    const name = [firstName, lastName].filter(Boolean).join(' ')
    if (!name || !username) {
      throw new Error(
        'A teacher directory entry is missing its name or username.',
      )
    }

    return { name, username }
  })

  return [
    ...new Map(teachers.map((teacher) => [teacher.username, teacher])).values(),
  ].sort((left, right) => left.name.localeCompare(right.name))
}
