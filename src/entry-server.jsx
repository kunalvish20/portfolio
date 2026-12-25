import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { createJsonLd, createLlmsTxt } from './seo.js'

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
