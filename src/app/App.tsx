/**
  File: App.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Compose the browser router, app-wide providers, route pages, and global overlays.
  - Share account, progress, discovery, tutorial, and media state across navigation.
  - Load map and developer pages on demand; mount global overlays after startup.

  Usage:
  - Mounted by main.tsx as the root of the routed application.

  Notes:
  - Route content becomes inert while the journal, media viewer, or fullscreen player is active.
 */

// React
import { lazy, Suspense } from 'react'
import type { ReactNode } from 'react'

// Routing
import { BrowserRouter, Route, Routes } from 'react-router-dom'

// Application code
import { Layout } from '@/components/layout/Layout'
import { FullscreenLayout } from '@/components/layout/FullscreenLayout'
import { FullscreenNavbarLayout } from '@/components/layout/FullscreenNavbarLayout'
import { NotFound } from '@/components/app-states/NotFound'
import { ErrorBoundary } from '@/components/app-states/ErrorBoundary'
import { Loading } from '@/components/app-states/Loading'
import { SplashScreen } from '@/components/app-states/SplashScreen'
import { GlobalOverlayLayer } from '@/components/toasts/GlobalOverlayLayer'
import { JournalModal } from '@/journal/journal-ui/JournalModal'
import { HomePage } from './pages/HomePage'
import { ExperienceHomePage } from './pages/ExperienceHomePage'
import { LoginPage } from './pages/LoginPage'
import { ProfilePage } from './pages/ProfilePage'
import { RegisterPage } from './pages/RegisterPage'
import { ModulePage, ModuleActivityPage } from './pages/ModulePage'
import { ModuleFieldworkPage } from './pages/module/ModuleFieldworkPage'
import { ModuleQuizPage } from './pages/module/ModuleQuizPage'
import { ModuleSectionIndexPage } from './pages/module/ModuleSectionIndexPage'
import { AcknowledgementsPage } from './pages/AcknowledgementsPage'
import { AudioPlayerPanel } from '@/module-tools/media-player/components/AudioPlayerPanel'
import { AppStartup } from './AppStartup'
import { ModulePreloadProvider } from '@/modules/ModulePreloadProvider'
import { JournalProvider } from '@/journal/context/JournalProvider'
import { AlbertaDiscoveriesProvider } from '@/save-data/alberta-discoveries/AlbertaDiscoveriesProvider'
import { useJournal } from '@/journal/context/useJournal'
import { ExpeditionProgressProvider } from '@/save-data/expedition-progress'
import { QuizResultsProvider } from '@/save-data/quiz-results'
import { MapSettingsProvider } from '@/save-data/map-settings'
import { ExpeditionSessionProvider } from '@/save-data/expedition-session'
import { TutorialProvider } from '@/tutorials/TutorialProvider'
import { AudioPlayerProvider } from '@/module-tools/media-player/provider/AudioPlayerProvider'
import { useAudioPlayer } from '@/module-tools/media-player/hooks/useAudioPlayer'
import { MediaViewerProvider } from '@/module-tools/media-viewer/provider/MediaViewerProvider'
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import { MapInfoPanelProvider } from '@/module-tools/map-info-panel/provider/MapInfoPanelProvider'
import { AuthProvider } from '@/auth/AuthProvider'
import { AccountProfileProvider } from '@/auth/AccountProfileProvider'

const ExploreMap = lazy(() =>
  import('./pages/ExploreMap').then(({ ExploreMap }) => ({
    default: ExploreMap,
  })),
)

const DeveloperPage = lazy(() =>
  import('@/components/development/developer-page/DeveloperPage').then(
    ({ DeveloperPage }) => ({ default: DeveloperPage }),
  ),
)

// Prevent background page interaction while a blocking or fullscreen feature is active.
function AppRouteContent({ children }: { children: ReactNode }) {
  const { isOpen: isJournalOpen } = useJournal()
  const { isOpen: isMediaViewerOpen } = useMediaViewer()
  const { isFullscreen: isPlayerFullscreen } = useAudioPlayer()

  return (
    <div inert={isJournalOpen || isMediaViewerOpen || isPlayerFullscreen}>
      {children}
    </div>
  )
}

// Place shared state providers above routes so pages can safely reuse them during navigation.
export function App() {
  return (
    <BrowserRouter>
      {/* Keep the current account session available to every route. */}
      <AuthProvider>
        {/* Load expedition progress before rendering pages that depend on it. */}
        <ExpeditionProgressProvider
          fallback={<SplashScreen isExiting={false} />}
        >
          <QuizResultsProvider fallback={<SplashScreen isExiting={false} />}>
            {/* The saved session remembers where the learner left off; it is separate from progress. */}
            <ExpeditionSessionProvider
              fallback={<SplashScreen isExiting={false} />}
            >
              {/* Base-map discoveries are stored separately from expedition progress. */}
              <AlbertaDiscoveriesProvider
                fallback={<SplashScreen isExiting={false} />}
              >
                {/* Saved map choices are separate from progress and can be turned off. */}
                <MapSettingsProvider
                  fallback={<SplashScreen isExiting={false} />}
                >
                  <JournalProvider>
                    <TutorialProvider>
                      <ModulePreloadProvider>
                        {/* Keep playback state alive while learners move between routes. */}
                        <AudioPlayerProvider>
                          <MediaViewerProvider>
                            {/* Contain rendering errors within the application shell. */}
                            <ErrorBoundary>
                              <MapInfoPanelProvider>
                                <AccountProfileProvider>
                                  <AppStartup
                                    overlays={
                                      // Mount persistent overlays only after app startup is ready.
                                      <GlobalOverlayLayer
                                        mediaPlayer={<AudioPlayerPanel />}
                                      />
                                    }
                                  >
                                    <AppRouteContent>
                                      <Routes>
                                        <Route element={<Layout />}>
                                          <Route
                                            index
                                            element={<ExperienceHomePage />}
                                          />
                                          <Route
                                            path="login"
                                            element={<LoginPage />}
                                          />
                                          <Route
                                            path="register"
                                            element={<RegisterPage />}
                                          />
                                          <Route
                                            path="profile"
                                            element={<ProfilePage />}
                                          />
                                          <Route
                                            path="base-camp"
                                            element={<HomePage />}
                                          />
                                          <Route
                                            path="credits"
                                            element={<AcknowledgementsPage />}
                                          />
                                        </Route>
                                        <Route element={<FullscreenLayout />}>
                                          <Route
                                            path="explore"
                                            element={<ExploreMap />}
                                          />
                                          <Route
                                            path="expeditions/:moduleId/explore"
                                            element={<ExploreMap />}
                                          />
                                        </Route>
                                        <Route
                                          element={<FullscreenNavbarLayout />}
                                        >
                                          <Route
                                            path="expeditions/:moduleId/field-work/:fieldworkId"
                                            element={<ModuleFieldworkPage />}
                                          />
                                          <Route
                                            path="expeditions/:moduleId/quizzes/:quizId"
                                            element={<ModuleQuizPage />}
                                          />
                                        </Route>
                                        <Route element={<Layout />}>
                                          <Route
                                            path="development"
                                            element={
                                              import.meta.env
                                                .VITE_ENVIRONMENT ===
                                              'development' ? (
                                                <Suspense
                                                  fallback={<Loading />}
                                                >
                                                  <DeveloperPage />
                                                </Suspense>
                                              ) : (
                                                <NotFound />
                                              )
                                            }
                                          />
                                          <Route
                                            path="expeditions/modules/*"
                                            element={<NotFound />}
                                          />
                                          <Route
                                            path="expeditions/:moduleId"
                                            element={<ModulePage />}
                                          />
                                          <Route
                                            path="expeditions/:moduleId/activity"
                                            element={<ModuleActivityPage />}
                                          />
                                          <Route
                                            path="expeditions/:moduleId/quizzes"
                                            element={
                                              <ModuleSectionIndexPage kind="quiz" />
                                            }
                                          />
                                          <Route
                                            path="expeditions/:moduleId/field-work"
                                            element={
                                              <ModuleSectionIndexPage kind="fieldwork" />
                                            }
                                          />
                                          <Route
                                            path="*"
                                            element={<NotFound />}
                                          />
                                        </Route>
                                      </Routes>
                                    </AppRouteContent>
                                  </AppStartup>
                                </AccountProfileProvider>
                              </MapInfoPanelProvider>
                            </ErrorBoundary>
                            <JournalModal />
                          </MediaViewerProvider>
                        </AudioPlayerProvider>
                      </ModulePreloadProvider>
                    </TutorialProvider>
                  </JournalProvider>
                </MapSettingsProvider>
              </AlbertaDiscoveriesProvider>
            </ExpeditionSessionProvider>
          </QuizResultsProvider>
        </ExpeditionProgressProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
