/**
  File: accountProfileService.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Read Alberta Tomorrow profile details, avatars, and linked teacher students.

  Usage:
  - Called by AccountProfileProvider for authenticated users.

  Notes:
  - This service only reads Simulator data; it does not modify it.
 */

// Amplify
import { get, post } from 'aws-amplify/api'
import { fetchAuthSession } from 'aws-amplify/auth'

// Application code
import { albertaTomorrowBackend } from './backendConfig'

type JsonRecord = Record<string, unknown>

export type AccountProfile = {
  accountType: string | null
  firstName: string | null
  lastName: string | null
  email: string | null
  school: string | null
  grade: string | null
  curriculum: string | null
  teacher: string | null
  objective: string | null
  avatarKey: string | null
}

export type TeacherStudent = {
  username: string
  firstName: string | null
  lastName: string | null
  email: string | null
  points: number | null
  avatarKey: string | null
}

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function getStringAttribute(record: JsonRecord, key: string): string | null {
  const attribute = record[key]
  if (!isRecord(attribute) || typeof attribute.S !== 'string') return null

  const value = attribute.S.trim()
  return !value || value === 'null' || value === '__NO_TEACHER__' ? null : value
}

function getAvatarKey(record: JsonRecord): string | null {
  const avatarKey = getStringAttribute(record, 'avatar')
  return avatarKey === 'default-avatar.png' ||
    avatarKey?.endsWith('/default-avatar.png')
    ? null
    : avatarKey
}

function getNumberAttribute(record: JsonRecord, key: string): number | null {
  const attribute = record[key]
  if (!isRecord(attribute) || typeof attribute.N !== 'string') return null

  const value = Number.parseInt(attribute.N, 10)
  return Number.isFinite(value) ? value : null
}

function getBooleanAttribute(record: JsonRecord, key: string): boolean {
  const attribute = record[key]
  if (!isRecord(attribute)) return false
  if (typeof attribute.N === 'string') return Number(attribute.N) !== 0
  if (typeof attribute.S !== 'string') return false

  const value = attribute.S.trim().toLowerCase()
  return Boolean(value) && !['false', '0', 'null'].includes(value)
}

async function getIdToken() {
  const session = await fetchAuthSession()
  const idToken = session.tokens?.idToken?.toString()
  if (!idToken) throw new Error('No Cognito ID token is available.')
  return idToken
}

export async function fetchAccountProfile(
  username: string,
): Promise<AccountProfile | null> {
  const idToken = await getIdToken()
  const response = await get({
    apiName: 'api',
    path: `/user/${encodeURIComponent(username)}`,
    options: { headers: { Authorization: idToken } },
  }).response
  const data: unknown = await response.body.json()
  if (!isRecord(data) || !Array.isArray(data.Items)) {
    throw new Error('The account profile response is invalid.')
  }

  const profile = data.Items.find(
    (item): item is JsonRecord =>
      isRecord(item) && getStringAttribute(item, 'UserTransaction') === 'user0',
  )
  if (!profile) return null

  return {
    accountType: getStringAttribute(profile, 'usertype'),
    firstName: getStringAttribute(profile, 'firstname'),
    lastName: getStringAttribute(profile, 'lastname'),
    email: getStringAttribute(profile, 'email'),
    school: getStringAttribute(profile, 'school'),
    grade: getStringAttribute(profile, 'grade'),
    curriculum: getStringAttribute(profile, 'curriculum'),
    teacher: getStringAttribute(profile, 'teacher'),
    objective: getStringAttribute(profile, 'rationale'),
    avatarKey: getAvatarKey(profile),
  }
}

export async function fetchProfileAvatarUrl(
  avatarKey: string,
): Promise<string> {
  const idToken = await getIdToken()
  const response = await post({
    apiName: 'api',
    path: `/download/${encodeURIComponent(avatarKey)}`,
    options: {
      headers: { Authorization: idToken },
      body: { bucket: albertaTomorrowBackend.imageBucket },
    },
  }).response
  const data: unknown = await response.body.json()
  const payload = isRecord(data) && isRecord(data.body) ? data.body : data
  if (!isRecord(payload) || typeof payload.tempLink !== 'string') {
    throw new Error('The avatar download response is invalid.')
  }

  return payload.tempLink
}

export async function fetchTeacherStudents(
  username: string,
): Promise<TeacherStudent[]> {
  const idToken = await getIdToken()
  const response = await post({
    apiName: 'api',
    path: '/students/teacher',
    options: {
      headers: { Authorization: idToken },
      body: { username },
    },
  }).response
  const data: unknown = await response.body.json()
  if (!isRecord(data) || !Array.isArray(data.Items)) {
    throw new Error('The teacher student list response is invalid.')
  }

  return data.Items.map((item): TeacherStudent => {
    if (!isRecord(item)) {
      throw new Error('The teacher student list contains an invalid entry.')
    }

    const studentUsername = getStringAttribute(item, 'UserName')
    if (!studentUsername) {
      throw new Error('A teacher student entry has no username.')
    }

    return {
      username: studentUsername,
      firstName: getStringAttribute(item, 'firstname'),
      lastName: getStringAttribute(item, 'lastname'),
      email: getBooleanAttribute(item, 'noemail')
        ? null
        : getStringAttribute(item, 'email'),
      points: getNumberAttribute(item, 'points'),
      avatarKey: getAvatarKey(item),
    }
  })
}
