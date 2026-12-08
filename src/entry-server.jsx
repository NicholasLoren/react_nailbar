import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

// Used only at build time by scripts/prerender.mjs to turn each route into
// real HTML, so crawlers get the page content without running JavaScript.
export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}
