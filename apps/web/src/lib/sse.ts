import { openSSE, BrainEventType } from './api';

export interface SSEHandlers {
  onStart?: (data: any) => void;
  onToken?: (data: any) => void;
  onDone?: (data: any) => void;
  onError?: (data: any) => void;
}

export function subscribeToStream(path: string, handlers: SSEHandlers) {
  return openSSE(path, ({ type, data }) => {
    const map: Record<BrainEventType, ((d: any) => void) | undefined> = {
      start: handlers.onStart,
      token: handlers.onToken,
      done: handlers.onDone,
      error: handlers.onError,
    };
    map[type]?.(data);
  });
}
