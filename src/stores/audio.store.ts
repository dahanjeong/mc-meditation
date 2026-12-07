import { create } from "zustand"

export type BackgroundSound = "rain" | "waves" | "forest" | "white-noise" | null

export interface AudioState {
  // State
  isPlaying: boolean
  currentAudioId: string | null
  volume: number
  playbackRate: number
  backgroundSound: BackgroundSound
  bgVolume: number
  timeElapsed: number
  duration: number

  // Actions
  play: (audioId: string, duration: number) => void
  pause: () => void
  toggle: () => void
  setVolume: (volume: number) => void
  setPlaybackRate: (rate: number) => void
  setBackgroundSound: (sound: BackgroundSound) => void
  setBgVolume: (volume: number) => void
  setTimeElapsed: (time: number) => void
  reset: () => void
}

export const useAudioStore = create<AudioState>((set) => ({
  // Initial state
  isPlaying: false,
  currentAudioId: null,
  volume: 0.8,
  playbackRate: 1,
  backgroundSound: null,
  bgVolume: 0.3,
  timeElapsed: 0,
  duration: 0,

  // Actions
  play: (audioId: string, duration: number) => {
    set({
      isPlaying: true,
      currentAudioId: audioId,
      duration,
      timeElapsed: 0,
    })
  },

  pause: () => {
    set({ isPlaying: false })
  },

  toggle: () => {
    set((state) => ({ isPlaying: !state.isPlaying }))
  },

  setVolume: (volume) => {
    set({ volume })
  },

  setPlaybackRate: (rate) => {
    set({ playbackRate: rate })
  },

  setBackgroundSound: (backgroundSound) => {
    set({ backgroundSound })
  },

  setBgVolume: (bgVolume) => {
    set({ bgVolume })
  },

  setTimeElapsed: (timeElapsed) => {
    set({ timeElapsed })
  },

  reset: () => {
    set({
      isPlaying: false,
      currentAudioId: null,
      timeElapsed: 0,
      duration: 0,
    })
  },
}))
