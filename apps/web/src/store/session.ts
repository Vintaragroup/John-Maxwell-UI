import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SessionMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
}

export interface SessionEventRec {
  id: string;
  type: 'message' | 'tts' | 'meta' | 'error';
  payload: any;
  createdAt: number;
}

interface SessionState {
  sessionId?: string;
  userProfile?: any;
  messages: SessionMessage[];
  events: SessionEventRec[];
  setSession: (id: string) => void;
  addMessage: (m: SessionMessage) => void;
  addEvent: (e: SessionEventRec) => void;
  setUserProfile: (p: any) => void;
  reset: () => void;
}

export const useSessionStore = create<SessionState>()(persist((set) => ({
  sessionId: undefined,
  userProfile: undefined,
  messages: [],
  events: [],
  setSession: (id) => set(() => ({ sessionId: id })),
  addMessage: (m) => set((s) => ({ messages: [...s.messages, m] })),
  addEvent: (e) => set((s) => ({ events: [...s.events, e] })),
  setUserProfile: (p) => set(() => ({ userProfile: p })),
  reset: () => set(() => ({ messages: [], events: [] })),
}), { name: 'jm-session' }));
