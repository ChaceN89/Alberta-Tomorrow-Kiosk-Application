/**
  File: SplashScreen.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Oct 29, 2026

  Description:
  - Show the branded initial loading screen and fade transition.

  Usage:
  - Shared and app-state UI is imported by app or feature flows.

  Notes:
  - None.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Assets
import logo from '@/assets/expedition.svg'

// Application code
import { Loading } from './Loading'

type SplashScreenProps = {
  isExiting: boolean
}

export function SplashScreen({ isExiting }: SplashScreenProps) {
  const { t } = useTranslation('global')

  return (
    <div
      className={`splash-screen fixed inset-0 z-(--z-splash) grid place-items-center bg-canvas ${
        isExiting ? 'splash-screen--exiting' : ''
      }`}
    >
      <div className="flex flex-col items-center px-6 text-center">
        <img src={logo} alt="" className="mb-5 size-16" />
        <h1 className="text-2xl font-bold text-pine">{t('app.name')}</h1>
        <Loading label={t('app.startupLoading')} />
      </div>
    </div>
  )
}
