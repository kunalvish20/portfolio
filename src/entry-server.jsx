import { StrictMode } from 'react'
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App.jsx'
import Updates from './sections/Updates.jsx'

export { createJsonLd, createLlmsTxt } from './seo.js'

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )

export const renderUpdates = () => renderToStaticMarkup(<Updates />)
