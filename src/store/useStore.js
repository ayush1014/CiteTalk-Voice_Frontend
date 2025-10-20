import { create } from 'zustand'

export const useStore = create((set) => ({
  // Avatar state
  isAvatarReady: false,
  setAvatarReady: (ready) => set({ isAvatarReady: ready }),
  
  // Video state
  showVideo: false,
  videoUrl: null,
  setShowVideo: (show) => set({ showVideo: show }),
  setVideoUrl: (url) => set({ videoUrl: url }),
  
  // Chat state
  messages: [],
  isLoading: false,
  addMessage: (message) => set((state) => ({ 
    messages: [...state.messages, message] 
  })),
  setLoading: (loading) => set({ isLoading: loading }),
  clearMessages: () => set({ messages: [] }),
  
  // Streaming state
  isStreaming: false,
  streamingSession: null,
  setStreaming: (streaming) => set({ isStreaming: streaming }),
  setStreamingSession: (session) => set({ streamingSession: session }),
}))
