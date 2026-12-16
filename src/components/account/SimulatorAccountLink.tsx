/**
  File: SimulatorAccountLink.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Link to the shared Alberta Tomorrow Simulator account experience.

  Usage:
  - Reused by the login, registration, and profile pages.

  Notes:
  - The Simulator and Expeditions share the same Alberta Tomorrow account.
 */

// React
import type { ReactNode } from 'react'

type SimulatorAccountLinkProps = {
  children: ReactNode
  className: string
}

export function SimulatorAccountLink({
  children,
  className,
}: SimulatorAccountLinkProps) {
  return (
    <a
      className={className}
      href="https://www.simulator.albertatomorrow.ca/"
      target="_blank"
      rel="noreferrer"
    >
      {children}
    </a>
  )
}
