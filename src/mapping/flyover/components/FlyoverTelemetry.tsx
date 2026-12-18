/**
  File: FlyoverTelemetry.tsx | Author: Chace Nielson
  Date Created: Nov 5, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Show map coordinates and a compact flight instrument stack.

  Usage:
  - Rendered by PlaneHud whenever the map is displayed.

  Notes:
  - Coordinates use the same centered bottom position in map and flight modes.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { FreeLookIcon } from '@/components/icons/FreeLookIcon'
import { flightMotionSettings } from '@/mapping/map-settings/globalMapSettings'

type FlyoverTelemetryProps = {
  isFlightActive: boolean
  isFreeLooking: boolean
  altitudeMeters: number
  speedMetersPerSecond: number
  latitude: number
  longitude: number
}

export function FlyoverTelemetry({
  isFlightActive,
  isFreeLooking,
  altitudeMeters,
  speedMetersPerSecond,
  latitude,
  longitude,
}: FlyoverTelemetryProps) {
  const { t, i18n } = useTranslation('mapping')
  const formatNumber = (value: number) =>
    value.toLocaleString(i18n.resolvedLanguage)
  const formatCoordinate = (value: number) => value.toFixed(5)
  const throttle = Math.max(
    0,
    Math.min(
      1,
      speedMetersPerSecond / flightMotionSettings.maxSpeedMetersPerSecond,
    ),
  )

  return (
    <>
      {isFlightActive && (
        <section
          className="plane-hud__flight-readings"
          aria-label={t('flyover.telemetryLabel')}
          aria-live="off"
        >
          <p>
            <span>{t('flyover.altitudeLabel')}</span>
            <strong>
              {t('flyover.metersValue', {
                value: formatNumber(altitudeMeters),
              })}
            </strong>
          </p>
          <div className="flight-throttle">
            <span>{t('flyover.throttleLabel')}</span>
            <div
              className="flight-throttle__track"
              role="meter"
              aria-label={t('flyover.throttleLabel')}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(throttle * 100)}
            >
              <span
                className="flight-throttle__marker"
                style={{ left: `${throttle * 100}%` }}
                aria-hidden="true"
              />
            </div>
            <strong>{Math.round(throttle * 100)}%</strong>
          </div>
        </section>
      )}
      {isFlightActive && isFreeLooking && (
        <div
          className="plane-hud__free-look"
          role="status"
          aria-label={t('flyover.freeLookActive')}
        >
          <FreeLookIcon />
          <span>{t('flyover.freeLookActive')}</span>
        </div>
      )}
      <section
        className="plane-hud__coordinates"
        aria-label={t('flyover.mapCoordinatesLabel')}
        aria-live="off"
      >
        <span>
          {t('flyover.latitudeShort')}:{' '}
          <strong>{formatCoordinate(latitude)}°</strong>
        </span>
        <span className="plane-hud__coordinate-divider" aria-hidden="true">
          |
        </span>
        <span>
          {t('flyover.longitudeShort')}:{' '}
          <strong>{formatCoordinate(longitude)}°</strong>
        </span>
      </section>
    </>
  )
}
