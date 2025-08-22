import { createSlice } from '@reduxjs/toolkit';

const playerSlice = createSlice({
  name: 'player',
  initialState: {
    currentTrack: null,
    isPlaying: false,
    volume: 50,
    progress: 0,
    playlist: [],
  },
  reducers: {
    setCurrentTrack: (state, action) => {
      state.currentTrack = action.payload;
      state.isPlaying = true;
    },
    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    setVolume: (state, action) => {
      state.volume = action.payload;
    },
    setProgress: (state, action) => {
      state.progress = action.payload;
    },
    setPlaylist: (state, action) => {
      state.playlist = action.payload;
    },
    nextTrack: (state) => {
      if (state.playlist.length > 0) {
        const currentIndex = state.playlist.findIndex(track => track.id === state.currentTrack?.id);
        const nextIndex = (currentIndex + 1) % state.playlist.length;
        state.currentTrack = state.playlist[nextIndex];
      }
    },
    prevTrack: (state) => {
      if (state.playlist.length > 0) {
        const currentIndex = state.playlist.findIndex(track => track.id === state.currentTrack?.id);
        const prevIndex = (currentIndex - 1 + state.playlist.length) % state.playlist.length;
        state.currentTrack = state.playlist[prevIndex];
      }
    },
  },
});

export const { 
  setCurrentTrack, 
  togglePlay, 
  setVolume, 
  setProgress, 
  setPlaylist, 
  nextTrack, 
  prevTrack 
} = playerSlice.actions;
export default playerSlice.reducer;