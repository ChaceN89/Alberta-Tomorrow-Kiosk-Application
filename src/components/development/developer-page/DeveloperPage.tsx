/**
  File: DeveloperPage.tsx | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Showcase the shared module tools with working examples.

  Usage:
  - Rendered only by the development-only /development route.

  Notes:
  - Individual examples live in separate components beside this page.
 */
import { useRef, useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { MapInfoPanelExample } from './MapInfoPanelExample'
import { MediaHotspotEditor } from './MediaHotspotEditor'
import { MediaPlayerExamples } from './MediaPlayerExamples'
import { MediaViewerExamples } from './MediaViewerExamples'

type DeveloperSection = 'examples' | 'media-viewer' | 'media-player'

export function DeveloperPage() {
  const { t } = useTranslation('development')
  const [activeSection, setActiveSection] =
    useState<DeveloperSection>('media-viewer')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const sections: {
    id: DeveloperSection
    label: string
  }[] = [
    { id: 'media-viewer', label: t('mediaHotspotEditor') },
    { id: 'media-player', label: t('mediaPlayerExamples') },
    { id: 'examples', label: t('examplesSection') },
  ]

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const nextIndex =
      event.key === 'ArrowRight'
        ? (currentIndex + 1) % sections.length
        : event.key === 'ArrowLeft'
          ? (currentIndex - 1 + sections.length) % sections.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? sections.length - 1
              : null

    if (nextIndex === null) return

    event.preventDefault()
    setActiveSection(sections[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="font-semibold text-pine">{t('moduleTools')}</p>
        <h1>{t('developerPageTitle')}</h1>
        <p className="text-lg text-muted">{t('developerPageDescription')}</p>
      </header>
      <nav
        role="tablist"
        aria-label={t('developerSections')}
        className="flex flex-wrap gap-2 border-b border-line"
      >
        {sections.map((section, index) => (
          <button
            key={section.id}
            ref={(element) => {
              tabRefs.current[index] = element
            }}
            id={`developer-tab-${section.id}`}
            type="button"
            role="tab"
            aria-selected={activeSection === section.id}
            aria-controls="developer-section-panel"
            tabIndex={activeSection === section.id ? 0 : -1}
            className={`min-h-11 rounded-t-lg border-b-2 px-4 py-2 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
              activeSection === section.id
                ? 'border-pine text-pine'
                : 'border-transparent text-muted hover:text-ink'
            }`}
            onClick={() => setActiveSection(section.id)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
          >
            {section.label}
          </button>
        ))}
      </nav>
      <section
        id="developer-section-panel"
        role="tabpanel"
        aria-labelledby={`developer-tab-${activeSection}`}
        tabIndex={0}
        className="space-y-8 outline-none focus-visible:outline-2 focus-visible:outline-focus"
      >
        {activeSection === 'examples' && (
          <>
            <MediaViewerExamples />
            <MapInfoPanelExample />
          </>
        )}
        {activeSection === 'media-viewer' && <MediaHotspotEditor />}
        {activeSection === 'media-player' && <MediaPlayerExamples />}
      </section>
    </div>
  )
}
