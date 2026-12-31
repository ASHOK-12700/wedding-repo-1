import React, { useEffect, useState } from 'react';
import { audioManager, AudioState } from '../audio/AudioManager';
import { WEDDING_CONFIG } from '../config/weddingConfig';

export const AudioControlPill: React.FC = () => {
  const [audio, setAudio] = useState<AudioState>(() => audioManager.getState());
  const [showSlider, setShowSlider] = useState(false);

  useEffect(() => audioManager.subscribe(setAudio), []);

  if (!audio.hasTrack) return null;

  const statusText = audio.error
    ? audio.statusLabel
    : audio.isPlaying
      ? audio.isMuted
        ? 'Muted'
        : 'Playing'
      : audio.statusLabel;

  return (
    <div
      className="audio-pill"
      onMouseEnter={() => setShowSlider(true)}
      onMouseLeave={() => setShowSlider(false)}
      onFocusCapture={() => setShowSlider(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setShowSlider(false);
        }
      }}
    >
      <button
        type="button"
        className="pill-btn"
        onClick={() => audioManager.togglePlay()}
        aria-label={
          audio.isPlaying
            ? `Pause ${WEDDING_CONFIG.audio.trackTitle}`
            : `Play ${WEDDING_CONFIG.audio.trackTitle}`
        }
        aria-pressed={audio.isPlaying}
      >
        <span className={`audio-dot ${audio.isPlaying ? 'is-live' : ''}`} aria-hidden="true" />
        <span>{audio.isPlaying ? 'Pause Music' : audio.isLoading ? 'Starting...' : 'Play Music'}</span>
      </button>

      <button
        type="button"
        className="pill-btn pill-icon-btn"
        onClick={() => audioManager.toggleMute()}
        aria-label={audio.isMuted ? 'Unmute wedding music' : 'Mute wedding music'}
        aria-pressed={audio.isMuted}
      >
        {audio.isMuted ? 'Muted' : 'Sound On'}
      </button>

      <span className="audio-status-text" role="status" aria-live="polite" title={audio.error || undefined}>
        {statusText}
      </span>

      {showSlider && (
        <label className="volume-wrap">
          <span className="visually-hidden">Music Volume</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.02}
            value={audio.isMuted ? 0 : audio.volume}
            onChange={(e) => audioManager.setVolume(parseFloat(e.target.value))}
          />
        </label>
      )}
    </div>
  );
};
