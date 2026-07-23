import { create } from 'zustand';

interface UiState {
  searchFocusRequested: boolean;
  requestSearchFocus: () => void;
  clearSearchFocusRequest: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  searchFocusRequested: false,
  requestSearchFocus: () => set({ searchFocusRequested: true }),
  clearSearchFocusRequest: () => set({ searchFocusRequested: false }),
}));
