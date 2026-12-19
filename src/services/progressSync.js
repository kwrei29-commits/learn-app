// Serializes progress snapshot syncs and broadcasts server-authoritative state
// (XP, level, claims) to every useUserProgress instance in the tab.
import { api } from './api';

export const SERVER_STATE_EVENT = 'learnhub:server-state';

let chain = Promise.resolve();
let pendingSnapshot = null;
let epoch = 0;

export const emitServerState = (payload, source = 'sync') => {
  if (typeof window === 'undefined' || !payload) return;
  window.dispatchEvent(new CustomEvent(SERVER_STATE_EVENT, { detail: { payload, source } }));
};

export const queueProgressSync = (snapshot) => {
  if (!snapshot) return chain;
  pendingSnapshot = snapshot;
  const myEpoch = epoch;

  chain = chain
    .then(async () => {
      if (myEpoch !== epoch) return;
      const snap = pendingSnapshot;
      pendingSnapshot = null;
      if (!snap || myEpoch !== epoch) return;

      try {
        const data = await api.putProgress(snap);
        if (myEpoch !== epoch || !data) return;
        emitServerState(data, 'sync');
      } catch (error) {
        // Offline / unauthorized syncs are retried with the next progress save.
        if (error?.status !== 401) {
          // eslint-disable-next-line no-console
          console.warn('[LearnHub] Sinkronisasi progres tertunda:', error?.message || error);
        }
      }
    })
    .catch(() => {});

  return chain;
};

export const flushProgressSync = () => chain;

export const resetProgressSync = () => {
  epoch += 1;
  pendingSnapshot = null;
  chain = Promise.resolve();
};
