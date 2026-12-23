// Serializes progress snapshot syncs and broadcasts server-authoritative state
// (XP, level, claims) to every useUserProgress instance in the tab.
import { api } from './api';

export const SERVER_STATE_EVENT = 'learnhub:server-state';

// Last snapshot that failed to reach the server (offline / network error).
// It is replayed on the next `online` event and cleared on auth changes so a
// different account can never inherit it.
const PENDING_KEY = 'learnhub-pending-progress';

let chain = Promise.resolve();
let pendingSnapshot = null;
let epoch = 0;

const savePending = (snapshot) => {
  try { localStorage.setItem(PENDING_KEY, JSON.stringify(snapshot)); } catch { /* storage full/blocked */ }
};

const clearPending = () => {
  try { localStorage.removeItem(PENDING_KEY); } catch { /* storage blocked */ }
};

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
        clearPending();
        if (myEpoch !== epoch || !data) return;
        emitServerState(data, 'sync');
      } catch (error) {
        // Keep the snapshot for the next connection; unauthorized syncs are
        // dropped because the session is gone.
        if (error?.status !== 401) {
          savePending(snap);
          // eslint-disable-next-line no-console
          console.warn('[LearnHub] Sinkronisasi progres tertunda:', error?.message || error);
        }
      }
    })
    .catch(() => {});

  return chain;
};

export const flushProgressSync = () => chain;

// Re-send the snapshot that failed while offline (called when back online).
export const flushPendingProgress = () => {
  let raw = null;
  try { raw = localStorage.getItem(PENDING_KEY); } catch { return chain; }
  if (!raw) return chain;
  clearPending();
  let snapshot = null;
  try { snapshot = JSON.parse(raw); } catch { return chain; }
  if (!snapshot) return chain;
  return queueProgressSync(snapshot);
};

export const resetProgressSync = () => {
  epoch += 1;
  pendingSnapshot = null;
  chain = Promise.resolve();
  clearPending();
};
