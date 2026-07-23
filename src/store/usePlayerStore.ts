import { create } from 'zustand';

interface PlayerState {
  currentChannelId: string | null;
  isPlaying: boolean;
  isLocked: boolean;
  isFullscreen: boolean;
  isMuted: boolean;
  showControls: boolean;
  setCurrentChannel: (channelId: string | null) => void;
  setPlaying: (playing: boolean) => void;
  toggleLocked: () => void;
  setFullscreen: (fullscreen: boolean) => void;
  toggleMuted: () => void;
  setShowControls: (show: boolean) => void;
  reset: () => void;
}

const initialState = {
  currentChannelId: null,
  isPlaying: true,
  isLocked: false,
  isFullscreen: false,
  isMuted: false,
  showControls: true,
};

export const usePlayerStore = create<PlayerState>((set) => ({
  ...initialState,
  setCurrentChannel: (channelId) => set({ currentChannelId: channelId }),
  setPlaying: (playing) => set({ isPlaying: playing }),
  toggleLocked: () => set((s) => ({ isLocked: !s.isLocked })),
  setFullscreen: (fullscreen) => set({ isFullscreen: fullscreen }),
  toggleMuted: () => set((s) => ({ isMuted: !s.isMuted })),
  setShowControls: (show) => set({ showControls: show }),
  reset: () => set(initialState),
}));
