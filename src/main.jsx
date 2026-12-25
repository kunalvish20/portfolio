import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/funnel-display'
import './index.css'
import 'lenis/dist/lenis.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production build ships prerendered HTML (scripts/prerender.mjs).
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
