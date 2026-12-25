import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/funnel-display'
import './index.css'
import 'lenis/dist/lenis.css'
import App from './App.jsx'
import Updates from './sections/Updates.jsx'

const root = document.getElementById('root')
// In production /test is a static file, so this route is only for `npm run dev`.
const Page = import.meta.env.DEV && /^\/test\/?$/.test(window.location.pathname) ? Updates : App
const app = (
  <StrictMode>
    <Page />
  </StrictMode>
)

// The production build ships prerendered HTML (scripts/prerender.mjs).
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
