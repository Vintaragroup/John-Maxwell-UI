export type Role = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: Role;
  text: string;
  timestamp: number; // epoch ms
  quote?: string;
}

export type BrainEventType = 'start' | 'token' | 'done' | 'error';

export interface BrainEvent<T = any> {
  type: BrainEventType;
  data?: T;
  message?: string;
}

export interface SessionEvent {
  id: string;
  sessionId: string;
  createdAt: number;
  type: 'message' | 'tts' | 'meta' | 'error';
  payload: any;
}

export interface SessionState {
  sessionId: string;
  userProfile?: any;
  messages: Message[];
  events: SessionEvent[];
}

export interface TTSResponse {
  audioUrl?: string; // if hosted
  audioBase64?: string; // if inline
  contentType?: string; // e.g., 'audio/mpeg'
}
