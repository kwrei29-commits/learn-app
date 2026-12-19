import { initializeApp } from 'firebase/app';
import { getDatabase, get, ref, push, set, onValue, query, orderByChild, limitToLast, serverTimestamp } from 'firebase/database';
import { firebaseConfig } from '../config/firebase';

let app = null;
let db = null;
let initialized = false;
let configChecked = false;
let configValid = false;

// Check if Firebase config is valid (not placeholder)
const isFirebaseConfigured = () => {
  return firebaseConfig.apiKey !== 'YOUR_API_KEY' && 
         firebaseConfig.projectId !== 'YOUR_PROJECT_ID';
};

export const initFirebase = () => {
  if (initialized) return { app, db };

  if (!configChecked) {
    configChecked = true;
    configValid = isFirebaseConfigured();
    if (!configValid) console.log('Firebase not configured, using localStorage fallback');
  }

  if (!configValid) {
    return { app: null, db: null };
  }
  
  try {
    app = initializeApp(firebaseConfig);
    db = getDatabase(app);
    initialized = true;
    console.log('Firebase initialized');
  } catch (error) {
    console.error('Firebase init error:', error);
  }
  
  return { app, db };
};

// LocalStorage fallback
const LOCALSTORAGE_KEY = 'learnhub-leaderboard';
const LOCALSCORE_EVENT = 'learnhub-leaderboard-change';

const getLocalScores = () => {
  try {
    const saved = localStorage.getItem(LOCALSTORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveLocalScores = (scores) => {
  try {
    localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify(scores));
    window.dispatchEvent(new Event(LOCALSCORE_EVENT));
  } catch (e) {
    console.error('Failed to save leaderboard:', e);
  }
};

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

export const submitScore = async (scoreData) => {
  const { db } = initFirebase();
  
  const data = {
    ...scoreData,
    timestamp: Date.now(),
    id: generateId()
  };
  
  if (db) {
    try {
      const scoresRef = ref(db, 'leaderboard');
      const newScoreRef = push(scoresRef);
      const firebaseData = {
        ...scoreData,
        timestamp: serverTimestamp(),
        id: newScoreRef.key
      };
      await set(newScoreRef, firebaseData);
      return data;
    } catch (error) {
      console.error('Firebase submit error, falling back to localStorage:', error);
    }
  }
  
  // localStorage fallback
  const scores = getLocalScores();
  scores.push(data);
  // Keep only top 1000 scores
  scores.sort((a, b) => (b.score || 0) - (a.score || 0));
  if (scores.length > 1000) scores.length = 1000;
  saveLocalScores(scores);
  return data;
};

export const subscribeToLeaderboard = (callback, limit = 100) => {
  const { db } = initFirebase();
  
  // Initial load
  const initialScores = db ? [] : getLocalScores().slice(0, limit);
  if (!db) {
    callback(initialScores);
  }
  
  if (db) {
    try {
      const scoresRef = ref(db, 'leaderboard');
      const scoresQuery = query(scoresRef, orderByChild('score'), limitToLast(limit));
      
      const unsubscribe = onValue(scoresQuery, (snapshot) => {
        const scores = [];
        snapshot.forEach((childSnapshot) => {
          scores.push({ id: childSnapshot.key, ...childSnapshot.val() });
        });
        scores.sort((a, b) => (b.score || 0) - (a.score || 0));
        callback(scores);
      });
      
      return unsubscribe;
    } catch (error) {
      console.error('Firebase subscribe error, falling back to localStorage:', error);
    }
  }
  
  // localStorage fallback: react to same-tab saves and cross-tab storage events
  let lastScores = JSON.stringify(initialScores);
  const refresh = () => {
    const scores = getLocalScores().slice(0, limit);
    const current = JSON.stringify(scores);
    if (current !== lastScores) {
      lastScores = current;
      callback(scores);
    }
  };
  const onStorage = (event) => {
    if (event.key === LOCALSTORAGE_KEY) refresh();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(LOCALSCORE_EVENT, refresh);

  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(LOCALSCORE_EVENT, refresh);
  };
};

export const getLeaderboardOnce = async (limit = 100) => {
  const { db } = initFirebase();
  
  if (db) {
    try {
      const scoresRef = ref(db, 'leaderboard');
      const scoresQuery = query(scoresRef, orderByChild('score'), limitToLast(limit));
      
      const snapshot = await get(scoresQuery);
      const scores = [];
      snapshot.forEach((childSnapshot) => {
        scores.push({ id: childSnapshot.key, ...childSnapshot.val() });
      });
      scores.sort((a, b) => (b.score || 0) - (a.score || 0));
      return scores;
    } catch (error) {
      console.error('Firebase get error, falling back to localStorage:', error);
    }
  }
  
  return getLocalScores().slice(0, limit);
};

// Clear all scores (for testing)
export const clearLeaderboard = () => {
  saveLocalScores([]);
};