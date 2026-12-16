/**
  File: useAudioPlayerControls.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Control playback, seeking, volume, and speed for the active media track.

  Usage:
  - AudioPlayerProvider supplies media refs and state setters.

  Notes:
  - Keep media-specific behavior aligned across audio, direct video, and YouTube.
 */

// React
import { useCallback } from 'react'

// Application code
import { nextFastRate, nextSlowRate } from '../utils/playbackRates'
import type {
  QueuedAudioTrack,
  YouTubePlayerController,
} from '../provider/types'

type RefLike<T> = {
  current: T
}

type UseAudioPlayerControlsOptions = {
  audioRef: RefLike<HTMLAudioElement | null>
  directVideoRef: RefLike<HTMLVideoElement | null>
  videoPlayerRef: RefLike<YouTubePlayerController | null>
  currentItemRef: RefLike<QueuedAudioTrack | null>
  volumeRef: RefLike<number>
  playbackAttemptRef: RefLike<number>
  shouldStartYouTubeRef: RefLike<boolean>
  shouldStartDirectVideoRef: RefLike<boolean>
  isEnded: boolean
  isPlaying: boolean
  startPlayback: (audio: HTMLAudioElement) => void
  startDirectVideoPlayback: (video: HTMLVideoElement) => void
  startYouTubePlayback: () => void
  setCurrentTime: (time: number) => void
  setIsPlaying: (playing: boolean) => void
  setHasError: (hasError: boolean) => void
  setVolumeState: (volume: number) => void
}

export function useAudioPlayerControls({
  audioRef,
  directVideoRef,
  videoPlayerRef,
  currentItemRef,
  volumeRef,
  playbackAttemptRef,
  shouldStartYouTubeRef,
  shouldStartDirectVideoRef,
  isEnded,
  isPlaying,
  startPlayback,
  startDirectVideoPlayback,
  startYouTubePlayback,
  setCurrentTime,
  setIsPlaying,
  setHasError,
  setVolumeState,
}: UseAudioPlayerControlsOptions) {
  const pausePlayback = useCallback(() => {
    const currentItem = currentItemRef.current
    if (!currentItem) return

    playbackAttemptRef.current += 1
    if (currentItem.track.type === 'youtube') {
      shouldStartYouTubeRef.current = false
      videoPlayerRef.current?.pauseVideo()
    } else if (currentItem.track.type === 'video') {
      shouldStartDirectVideoRef.current = false
      directVideoRef.current?.pause()
    } else {
      audioRef.current?.pause()
    }

    setIsPlaying(false)
    setHasError(false)
  }, [
    audioRef,
    currentItemRef,
    directVideoRef,
    playbackAttemptRef,
    setHasError,
    setIsPlaying,
    shouldStartDirectVideoRef,
    shouldStartYouTubeRef,
    videoPlayerRef,
  ])

  const resumePlayback = useCallback(() => {
    const currentItem = currentItemRef.current
    if (!currentItem) return

    if (currentItem.track.type === 'youtube') {
      if (isEnded) videoPlayerRef.current?.seekTo(0, true)
      startYouTubePlayback()
      return
    }

    if (currentItem.track.type === 'video') {
      const video = directVideoRef.current
      if (!video) return

      if (video.ended) video.currentTime = 0
      startDirectVideoPlayback(video)
      return
    }

    const audio = audioRef.current
    if (!audio) return

    if (audio.ended) audio.currentTime = 0
    startPlayback(audio)
  }, [
    audioRef,
    currentItemRef,
    directVideoRef,
    isEnded,
    startDirectVideoPlayback,
    startPlayback,
    startYouTubePlayback,
    videoPlayerRef,
  ])

  const togglePlayback = useCallback(() => {
    const currentItem = currentItemRef.current
    if (!currentItem) return

    if (currentItem.track.type === 'youtube') {
      if (isPlaying) {
        shouldStartYouTubeRef.current = false
        videoPlayerRef.current?.pauseVideo()
      } else {
        if (isEnded) videoPlayerRef.current?.seekTo(0, true)
        startYouTubePlayback()
      }
      return
    }

    if (currentItem.track.type === 'video') {
      const video = directVideoRef.current
      if (!video) return

      if (video.paused) {
        if (video.ended) video.currentTime = 0
        startDirectVideoPlayback(video)
      } else {
        shouldStartDirectVideoRef.current = false
        video.pause()
      }
      return
    }

    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      if (audio.ended) audio.currentTime = 0
      startPlayback(audio)
    } else {
      audio.pause()
    }
  }, [
    audioRef,
    currentItemRef,
    directVideoRef,
    isEnded,
    isPlaying,
    shouldStartDirectVideoRef,
    shouldStartYouTubeRef,
    startDirectVideoPlayback,
    startPlayback,
    startYouTubePlayback,
    videoPlayerRef,
  ])

  const seek = useCallback(
    (seconds: number) => {
      if (!Number.isFinite(seconds)) return

      if (currentItemRef.current?.track.type === 'video') {
        const video = directVideoRef.current
        if (!video) return

        video.currentTime = Math.max(
          0,
          Math.min(
            seconds,
            Number.isFinite(video.duration) ? video.duration : 0,
          ),
        )
        setCurrentTime(video.currentTime)
        return
      }

      const audio = audioRef.current
      if (!audio) return

      audio.currentTime = Math.max(
        0,
        Math.min(seconds, Number.isFinite(audio.duration) ? audio.duration : 0),
      )
      setCurrentTime(audio.currentTime)
    },
    [audioRef, currentItemRef, directVideoRef, setCurrentTime],
  )

  const setVolume = useCallback(
    (nextVolume: number) => {
      const normalized = Math.max(0, Math.min(nextVolume, 1))
      volumeRef.current = normalized
      setVolumeState(normalized)
      if (audioRef.current) audioRef.current.volume = normalized
      if (directVideoRef.current) directVideoRef.current.volume = normalized
      videoPlayerRef.current?.setVolume(Math.round(normalized * 100))
    },
    [audioRef, directVideoRef, setVolumeState, videoPlayerRef, volumeRef],
  )

  const speedUp = useCallback(() => {
    if (currentItemRef.current?.track.type === 'video') {
      if (directVideoRef.current) {
        directVideoRef.current.playbackRate = nextFastRate(
          directVideoRef.current.playbackRate,
        )
      }
    } else if (audioRef.current) {
      audioRef.current.playbackRate = nextFastRate(
        audioRef.current.playbackRate,
      )
    }
  }, [audioRef, currentItemRef, directVideoRef])

  const slowDown = useCallback(() => {
    if (currentItemRef.current?.track.type === 'video') {
      if (directVideoRef.current) {
        directVideoRef.current.playbackRate = nextSlowRate(
          directVideoRef.current.playbackRate,
        )
      }
    } else if (audioRef.current) {
      audioRef.current.playbackRate = nextSlowRate(
        audioRef.current.playbackRate,
      )
    }
  }, [audioRef, currentItemRef, directVideoRef])

  return {
    pausePlayback,
    resumePlayback,
    togglePlayback,
    seek,
    setVolume,
    speedUp,
    slowDown,
  }
}
