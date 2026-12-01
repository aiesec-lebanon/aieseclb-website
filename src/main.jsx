import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fonts are bundled and served from aieseclb.org itself, so visiting the site sends nothing to
// Google. Same weights and character sets as the Google Fonts link they replace.
import '@fontsource/lato/400.css'
import '@fontsource/lato/700.css'
import '@fontsource/just-me-again-down-here/400.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
