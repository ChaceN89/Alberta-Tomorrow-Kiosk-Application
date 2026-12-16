/**
  File: TrackPlayButton.tsx | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Nov 6, 2026

  Description:
  - Offer concise playback and queue actions for audio and video tracks.
  - Passes optional onStart and onEnd callbacks so modules can record checkpoints.

  Usage:
  - Render in any module with a track, optional callbacks, and an optional play label.

  Notes:
  - When a different track is playing, learners can queue this track or start it immediately.
  - A track can only appear once in the queue at a time.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { Tooltip } from '@/components/shared/Tooltip'
import { AddToQueueIcon, PauseIcon, PlayIcon } from './AudioPlayerIcons'
import { useAudioPlayer } from '../hooks/useAudioPlayer'
import type { AudioPlayCallbacks, MediaTrack } from '../provider/types'
import { getTrackTranslationText } from '../utils/getTrackTranslationText'

type TrackPlayButtonProps = AudioPlayCallbacks & {
  track: MediaTrack
  playLabel?: string
}

export function TrackPlayButton({
  track,
  onStart,
  onEnd,
  playLabel,
}: TrackPlayButtonProps) {
  const { t, i18n } = useTranslation('moduleTools')
  const {
    track: current,
    isPlaying,
    isEnded,
    isClosing,
    queue,
    setPanelOpen,
    setFullscreen,
    playTrack,
    playNow,
    addToQueue,
    togglePlayback,
  } = useAudioPlayer()
  const isCurrent = current?.id === track.id
  const isActive = isCurrent && isPlaying
  const isQueued =
    current?.id === track.id || queue.some((item) => item.track.id === track.id)
  const callbacks = { onStart, onEnd }

  const action = isCurrent
    ? isActive
      ? 'pause'
      : isClosing || isEnded
        ? 'play'
        : 'resume'
    : isPlaying
      ? 'playNow'
      : 'play'

  const play = () => {
    if (track.type !== 'audio' && !isActive) {
      setPanelOpen(true)
      setFullscreen(true)
    }

    if (isCurrent) {
      if (isActive) {
        togglePlayback()
      } else {
        playTrack(track, callbacks)
      }
    } else if (isQueued || isPlaying) {
      playNow(track, callbacks)
    } else {
      playTrack(track, callbacks)
    }
  }
  const localizedTitle = getTrackTranslationText(
    i18n,
    track,
    'titleKey',
    track.title,
  )
  const actionLabel = isActive
    ? t('audioPlayer.pause')
    : (playLabel ?? t(`audioPlayer.${action}`))

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className="button track-play-button__action gap-2"
        aria-label={t(
          action === 'playNow'
            ? 'audioPlayer.playNowTrack'
            : `audioPlayer.${action}Track`,
          { title: localizedTitle },
        )}
        onClick={play}
      >
        {isActive ? (
          <PauseIcon className="size-5" />
        ) : (
          <PlayIcon className="size-5" />
        )}
        {actionLabel}
      </button>
      <Tooltip
        text={t(
          isQueued ? 'audioPlayer.alreadyInQueue' : 'audioPlayer.addToQueue',
        )}
      >
        <button
          type="button"
          className="button-secondary track-play-button__queue size-12 p-0 aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
          aria-disabled={isQueued}
          aria-label={t(
            isQueued
              ? 'audioPlayer.alreadyInQueueTrack'
              : 'audioPlayer.addToQueueTrack',
            { title: localizedTitle },
          )}
          onClick={() => {
            if (!isQueued) addToQueue(track, callbacks)
          }}
        >
          <AddToQueueIcon className="size-5" />
        </button>
      </Tooltip>
    </div>
  )
}
