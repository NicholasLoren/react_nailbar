import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Production pages arrive fully rendered (scripts/prerender.mjs), so React
// attaches to that HTML. In dev the root is empty, and the shared 404 page is
// marked data-fresh (it's served for any unknown URL), so render from scratch.
if (root.hasChildNodes() && !('fresh' in root.dataset)) hydrateRoot(root, app)
else createRoot(root).render(app)
