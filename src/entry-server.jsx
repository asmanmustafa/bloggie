import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

// Used by scripts/prerender.mjs so the first paint contains the real page.
export function render() {
  return renderToString(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  )
}
