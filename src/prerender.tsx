import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export { languages, localeDirection, productionOrigin, routeLanguage, routePage } from './config'
export { getSeo, publicRoutes } from './seo'

export function render(pathname: string) {
  return renderToString(<StaticRouter location={pathname}><App /></StaticRouter>)
}
