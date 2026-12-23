import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { ErrorBoundary } from './components/UI/ErrorBoundary.jsx'

// Register Service Worker for PWA (production only: in dev there is no
// generated sw.js and registration would fail with a MIME type error).
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  // When a freshly deployed service worker takes control, reload once so the
  // page runs the new JS/CSS instead of the stale cached version.
  const hadController = Boolean(navigator.serviceWorker.controller);
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || refreshing) return;
    refreshing = true;
    window.location.reload();
  });

  navigator.serviceWorker.register('/sw.js', { type: 'module' })
    .then(reg => {
      console.log('[SW] Registered:', reg?.scope || '/');
      reg?.update?.().catch(() => {});
    })
    .catch(err => console.error('[SW] Registration failed:', err))
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <AuthProvider>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </AuthProvider>
    </LanguageProvider>
  </StrictMode>,
)
