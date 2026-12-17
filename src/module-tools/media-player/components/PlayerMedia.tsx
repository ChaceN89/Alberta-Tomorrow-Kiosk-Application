/**
  File: PlayerMedia.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Nov 6, 2026

  Description:
  - Show YouTube or direct video content, or cover art for audio.

  Usage:
  - Rendered at the top of the player view by AudioPlayerPanel.

  Notes:
  - YouTube playback reports state through the shared player context.
 */

// Application code
import { useAudioPlayer } from '../hooks/useAudioPlayer'
import type { MediaTrack } from '../provider/types'
import { YouTubePlayer } from './YouTubePlayer'
import { DirectVideoPlayer } from './DirectVideoPlayer'

// Assets
import defaultAudioCover from '@/assets/default-audio-cover.svg'

type PlayerMediaProps = {
  track: MediaTrack
  isFullscreen: boolean
}

export function PlayerMedia({ track, isFullscreen }: PlayerMediaProps) {
  const {
    volume,
    onVideoPlayerReady,
    onVideoPlayingChange,
    onMediaEnded,
    onPlaybackError,
  } = useAudioPlayer()

  return (
    <div
      className={`audio-player-media-viewport ${
        isFullscreen
          ? 'audio-player-media-viewport--fullscreen'
          : 'audio-player-media-viewport--compact'
      }`}
    >
      {track.type === 'youtube' ? (
        <YouTubePlayer
          videoId={track.videoId}
          title={track.title}
          volume={volume}
          onReady={onVideoPlayerReady}
          onPlayingChange={onVideoPlayingChange}
          onEnded={onMediaEnded}
          onError={onPlaybackError}
        />
      ) : track.type === 'video' ? (
        <DirectVideoPlayer key={track.id} track={track} />
      ) : (
        <img
          src={track.coverArt ?? defaultAudioCover}
          alt=""
          className="audio-player-media-content size-full object-contain"
        />
      )}
    </div>
  )
}
