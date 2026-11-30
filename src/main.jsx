import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

const container = document.getElementById('root')

if (!container) {
  throw new Error('The #root element is missing from index.html')
}

const app = (
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
)

// Prerendered pages contain the real markup, so hydrate it. A plain client
// build keeps the boot fallback in #root and takes the createRoot path.
if (container.dataset.prerendered === 'true') {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
