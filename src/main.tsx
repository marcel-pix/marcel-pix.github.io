import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// ─── Scroll restoration fix ────────────────────────────────────────────────
// Tell the browser NOT to restore the previous scroll offset on refresh.
// This must be set synchronously, before createRoot, so it takes effect
// before any scroll-snap logic runs.
window.history.scrollRestoration = 'manual'

// If there is no hash in the URL (normal root load / refresh),
// force the page to the very top immediately.
// This runs before React renders, so scroll-snap cannot pick up a stale pos.
if (!window.location.hash) {
  window.scrollTo(0, 0)
}
// ──────────────────────────────────────────────────────────────────────────

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
