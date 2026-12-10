/**
  File: accountDataService.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Reserve account-data operations for a future Expeditions save API.

  Usage:
  - Replace these no-op operations when the backend save contract is ready.

  Notes:
  - Current expedition data continues to use browser storage.
 */
export function fetchUserData(_username: string): Promise<null> {
  void _username
  return Promise.resolve(null)
}

export function replaceUserData(_data: unknown): Promise<void> {
  void _data
  return Promise.resolve()
}

export function setUserData(_data: unknown): Promise<void> {
  void _data
  return Promise.resolve()
}

export function transferUserData(_data: unknown): Promise<void> {
  void _data
  return Promise.resolve()
}
