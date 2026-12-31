import { WEDDING_CONFIG } from '../config/weddingConfig';

export interface AudioState {
  hasTrack: boolean;
  isPlaying: boolean;
  isLoading: boolean;
  isMuted: boolean;
  volume: number;
  statusLabel: string;
  error: string | null;
}

type AudioListener = (state: AudioState) => void;

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getPlayerState?: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      height: string | number;
      width: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const SESSION_MUTE_KEY = 'wedding_audio_muted_v1';

class WeddingAudioManager {
  private audioEl: HTMLAudioElement | null = null;
  private ytPlayer: YTPlayerInstance | null = null;
  private ytReady = false;
  private ytInitStarted = false;
  private pendingYtPlay = false;
  private introAttempted = false;
  private userPaused = false;
  private wasPlayingBeforeHidden = false;
  private pausedByVisibility = false;
  private gestureListenersBound = false;
  private autoplayVerifyTimer: number | null = null;
  private ctx: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private listeners = new Set<AudioListener>();
  private ducked = false;

  private state: AudioState = {
    hasTrack: Boolean(WEDDING_CONFIG.audio.youtubeVideoId || WEDDING_CONFIG.audio.trackUrl),
    isPlaying: false,
    isLoading: false,
    isMuted: sessionStorage.getItem(SESSION_MUTE_KEY) === 'true',
    volume: 0.72,
    statusLabel: 'Music Ready',
    error: null,
  };

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
    }
  }

  public getState(): AudioState {
    return { ...this.state };
  }

  public subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    const snap = this.getState();
    this.listeners.forEach((fn) => fn(snap));
  }

  private clearVerifyTimer(): void {
    if (this.autoplayVerifyTimer !== null) {
      window.clearTimeout(this.autoplayVerifyTimer);
      this.autoplayVerifyTimer = null;
    }
  }

  private bindFirstGestureUnlock(): void {
    if (this.gestureListenersBound || typeof window === 'undefined') return;
    this.gestureListenersBound = true;

    const handleFirstGesture = () => {
      window.removeEventListener('pointerdown', handleFirstGesture, true);
      window.removeEventListener('keydown', handleFirstGesture, true);
      this.gestureListenersBound = false;

      if (!this.userPaused && !this.state.isPlaying && this.state.statusLabel !== 'Offline') {
        void this.play();
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { capture: true, passive: true });
  }

  /**
   * Called on intro load: attempts early YouTube playback using the single shared player
   * and arms one-shot first-interaction unlock if browser autoplay rules block unmuted audio.
   */
  public attemptIntroAutoplay(): void {
    if (!this.state.hasTrack || this.introAttempted) return;
    this.introAttempted = true;
    this.userPaused = false;
    this.bindFirstGestureUnlock();

    if (WEDDING_CONFIG.audio.youtubeVideoId) {
      this.pendingYtPlay = true;
      this.state.statusLabel = 'Starting...';
      this.emit();
      this.ensureYouTubePlayer();
    } else {
      void this.play();
    }
  }

  public playOnOpenInvitation(): void {
    if (this.userPaused || this.state.isPlaying || this.state.statusLabel === 'Offline') return;
    void this.play();
  }

  public tryResumeOnGesture(): void {
    if (!this.state.hasTrack || this.state.isPlaying || this.userPaused || this.state.statusLabel === 'Offline') return;
    if (this.ytPlayer && this.ytReady) {
      this.applyYouTubeGain(this.ytPlayer);
      this.ytPlayer.playVideo();
      this.state.isPlaying = true;
      this.state.isLoading = false;
      this.state.statusLabel = 'Playing';
      this.emit();
    } else {
      void this.play();
    }
  }

  private ensureYouTubeHost(): HTMLElement | null {
    if (typeof document === 'undefined') return null;
    const hostId = 'wedding-yt-bgm-host';
    let host = document.getElementById(hostId);
    if (!host) {
      host = document.createElement('div');
      host.id = hostId;
      host.setAttribute('aria-hidden', 'true');
      Object.assign(host.style, {
        position: 'fixed',
        bottom: '0px',
        right: '0px',
        width: '200px',
        height: '200px',
        opacity: '0.001',
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: '-1',
      });
      document.body.appendChild(host);
    }
    return host;
  }

  private mountYouTubeInstance(): void {
    const videoId = WEDDING_CONFIG.audio.youtubeVideoId;
    if (!videoId || this.ytPlayer || !window.YT?.Player) return;

    const host = this.ensureYouTubeHost();
    if (!host) return;

    const innerId = 'wedding-yt-player-frame';
    let inner = document.getElementById(innerId);
    if (!inner) {
      inner = document.createElement('div');
      inner.id = innerId;
      host.appendChild(inner);
    }

    this.ytPlayer = new window.YT.Player(innerId, {
      width: 200,
      height: 200,
      videoId,
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
        loop: 1,
        playlist: videoId,
        modestbranding: 1,
        playsinline: 1,
        rel: 0,
      },
      events: {
        onReady: (event) => {
          this.ytReady = true;
          this.state.isLoading = false;
          this.state.error = null;
          this.applyYouTubeGain(event.target);

          if (this.pendingYtPlay && !this.userPaused) {
            this.pendingYtPlay = false;
            if (document.hidden) {
              this.wasPlayingBeforeHidden = true;
              this.state.statusLabel = 'Paused';
            } else {
              event.target.playVideo();

              this.clearVerifyTimer();
              this.autoplayVerifyTimer = window.setTimeout(() => {
                const ps = window.YT?.PlayerState;
                const current = event.target.getPlayerState?.();
                if (!this.state.isPlaying && (!ps || current !== ps.PLAYING) && !this.userPaused) {
                  this.state.isLoading = false;
                  this.state.statusLabel = 'Tap to Play Music';
                  this.bindFirstGestureUnlock();
                  this.emit();
                }
              }, 1250);
            }
          } else if (!this.state.isPlaying) {
            this.state.statusLabel = 'Music Ready';
          }
          this.emit();
        },
        onStateChange: (event) => {
          const ps = window.YT?.PlayerState;
          if (!ps) return;
          if (event.data === ps.PLAYING) {
            this.clearVerifyTimer();
            this.pausedByVisibility = false;
            this.state.isPlaying = true;
            this.state.isLoading = false;
            this.state.error = null;
            this.state.statusLabel = 'Playing';
            this.applyYouTubeGain(event.target);
            this.emit();
          } else if (event.data === ps.PAUSED) {
            this.clearVerifyTimer();
            this.state.isPlaying = false;
            this.state.isLoading = false;
            this.state.statusLabel = this.pausedByVisibility || this.userPaused ? 'Paused' : 'Tap to Play Music';
            this.pausedByVisibility = false;
            this.emit();
          } else if (event.data === ps.BUFFERING) {
            this.state.isLoading = true;
            this.state.statusLabel = 'Starting...';
            this.emit();
          } else if (event.data === ps.ENDED) {
            event.target.seekTo(0, true);
            event.target.playVideo();
          }
        },
        onError: () => {
          this.clearVerifyTimer();
          this.pendingYtPlay = false;
          this.state.isPlaying = false;
          this.state.isLoading = false;
          this.state.error = 'Playback blocked or unavailable';
          this.state.statusLabel = 'Tap to Play Music';
          this.emit();
        },
      },
    });
  }

  private ensureYouTubePlayer(): void {
    const videoId = WEDDING_CONFIG.audio.youtubeVideoId;
    if (!videoId || typeof document === 'undefined') return;

    if (window.YT?.Player) {
      this.mountYouTubeInstance();
      return;
    }

    if (this.ytInitStarted) return;
    this.ytInitStarted = true;

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      this.mountYouTubeInstance();
    };

    if (!document.getElementById('yt-iframe-api-script')) {
      const script = document.createElement('script');
      script.id = 'yt-iframe-api-script';
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        script.remove();
        this.ytInitStarted = false;
        this.pendingYtPlay = false;
        this.state.isLoading = false;
        this.state.isPlaying = false;
        this.state.error = 'YouTube player requires internet access';
        this.state.statusLabel = 'Offline';
        this.emit();
      };
      document.head.appendChild(script);
    }
  }

  private applyYouTubeGain(player = this.ytPlayer): void {
    if (!player || !this.ytReady) return;
    const effective = Math.round(this.state.volume * (this.ducked ? 35 : 100));
    player.setVolume(Math.max(0, Math.min(100, effective)));
    if (this.state.isMuted) {
      player.mute();
    } else {
      player.unMute();
    }
  }

  private ensureGraph(): void {
    if (!WEDDING_CONFIG.audio.trackUrl) return;
    if (this.audioEl) return;

    const el = new Audio(WEDDING_CONFIG.audio.trackUrl);
    el.loop = true;
    el.preload = 'none';
    el.crossOrigin = 'anonymous';
    el.addEventListener('ended', () => {
      this.state.isPlaying = false;
      this.state.statusLabel = 'Paused';
      this.emit();
    });
    el.addEventListener('error', () => {
      this.state.error = 'Could not load ceremonial audio file.';
      this.state.isPlaying = false;
      this.state.statusLabel = 'Unavailable';
      this.emit();
    });

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      const source = ctx.createMediaElementSource(el);
      const gain = ctx.createGain();
      gain.gain.value = 0;
      source.connect(gain);
      gain.connect(ctx.destination);
      this.ctx = ctx;
      this.gainNode = gain;
    }

    this.audioEl = el;
  }

  private applyGain(immediate = false): void {
    if (WEDDING_CONFIG.audio.youtubeVideoId) {
      this.applyYouTubeGain();
      return;
    }
    const targetGain = this.state.isMuted ? 0 : this.state.volume * (this.ducked ? 0.35 : 1);
    if (this.gainNode && this.ctx) {
      const now = this.ctx.currentTime;
      this.gainNode.gain.cancelScheduledValues(now);
      if (immediate) {
        this.gainNode.gain.setValueAtTime(targetGain, now);
      } else {
        this.gainNode.gain.setTargetAtTime(targetGain, now, 0.25);
      }
    } else if (this.audioEl) {
      this.audioEl.muted = this.state.isMuted;
      this.audioEl.volume = targetGain;
    }
  }

  public async play(): Promise<void> {
    if (!this.state.hasTrack) return;
    this.userPaused = false;
    this.wasPlayingBeforeHidden = false;

    if (WEDDING_CONFIG.audio.youtubeVideoId) {
      this.state.error = null;
      this.ensureYouTubePlayer();
      if (this.ytPlayer && this.ytReady) {
        if (!this.state.isPlaying) {
          this.applyYouTubeGain(this.ytPlayer);
          this.ytPlayer.playVideo();
          this.state.isPlaying = true;
          this.state.isLoading = false;
          this.state.statusLabel = 'Playing';
          this.emit();
        }
      } else {
        this.pendingYtPlay = true;
        this.state.isLoading = true;
        this.state.statusLabel = 'Starting...';
        this.emit();
      }
      return;
    }

    this.ensureGraph();
    if (!this.audioEl) return;
    try {
      if (this.ctx && this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      await this.audioEl.play();
      this.state.isPlaying = true;
      this.state.error = null;
      this.state.statusLabel = 'Playing';
      this.applyGain();
      this.emit();
    } catch {
      this.state.error = 'Tap Play Music to listen';
      this.state.isPlaying = false;
      this.state.statusLabel = 'Tap to Play Music';
      this.bindFirstGestureUnlock();
      this.emit();
    }
  }

  public pause(): void {
    this.userPaused = true;
    this.wasPlayingBeforeHidden = false;
    this.pausedByVisibility = false;
    this.clearVerifyTimer();

    if (WEDDING_CONFIG.audio.youtubeVideoId) {
      this.pendingYtPlay = false;
      if (this.ytPlayer && this.ytReady) {
        this.ytPlayer.pauseVideo();
      }
      this.state.isPlaying = false;
      this.state.isLoading = false;
      this.state.statusLabel = 'Paused';
      this.emit();
      return;
    }

    if (!this.audioEl) return;
    this.audioEl.pause();
    this.state.isPlaying = false;
    this.state.statusLabel = 'Paused';
    this.emit();
  }

  public togglePlay(): void {
    if (!this.state.hasTrack) return;
    if (this.state.isPlaying || this.state.isLoading) {
      this.pause();
    } else {
      void this.play();
    }
  }

  public toggleMute(): void {
    this.state.isMuted = !this.state.isMuted;
    sessionStorage.setItem(SESSION_MUTE_KEY, String(this.state.isMuted));
    if (this.state.isMuted) {
      this.wasPlayingBeforeHidden = false;
    }
    this.applyGain();
    this.emit();
  }

  public setVolume(v: number): void {
    this.state.volume = Math.max(0, Math.min(1, v));
    if (this.state.volume > 0 && this.state.isMuted) {
      this.state.isMuted = false;
      sessionStorage.setItem(SESSION_MUTE_KEY, 'false');
    }
    this.applyGain();
    this.emit();
  }

  public setDuck(shouldDuck: boolean): void {
    this.ducked = shouldDuck;
    this.applyGain();
  }

  /**
   * Preserves current player instance and timestamp cleanly across section navigation or Replay.
   */
  public resetForReplay(): void {
    if (this.state.isPlaying) {
      this.applyGain();
    }
  }

  /**
   * Page Visibility API handler:
   * - Pauses audio when the wedding website tab is hidden / user switches away.
   * - Automatically resumes from the exact previous playback position when returning
   *   only if playback had been active before hiding and the guest did not manually pause or mute.
   */
  private handleVisibilityChange = (): void => {
    if (document.hidden) {
      if (this.state.isPlaying && !this.userPaused && !this.state.isMuted) {
        this.wasPlayingBeforeHidden = true;
        this.pausedByVisibility = true;
        if (WEDDING_CONFIG.audio.youtubeVideoId && this.ytPlayer && this.ytReady) {
          this.ytPlayer.pauseVideo();
        } else if (this.audioEl) {
          this.audioEl.pause();
        }
        this.state.isPlaying = false;
        this.state.statusLabel = 'Paused';
        this.emit();
      }
      return;
    }

    if (this.wasPlayingBeforeHidden && !this.userPaused && !this.state.isMuted) {
      this.wasPlayingBeforeHidden = false;
      this.pausedByVisibility = false;
      if (WEDDING_CONFIG.audio.youtubeVideoId && this.ytPlayer && this.ytReady) {
        this.applyYouTubeGain(this.ytPlayer);
        this.ytPlayer.playVideo();
        this.state.isPlaying = true;
        this.state.statusLabel = 'Playing';
        this.emit();
      } else if (this.audioEl) {
        void this.audioEl
          .play()
          .then(() => {
            this.state.isPlaying = true;
            this.state.statusLabel = 'Playing';
            this.emit();
          })
          .catch(() => {
            this.state.statusLabel = 'Tap to Play Music';
            this.emit();
          });
      }
    }
  };
}

export const audioManager = new WeddingAudioManager();
