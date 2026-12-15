import { useEffect, useState } from 'react'

export type Route = 'home' | 'log' | 'tags'

const ROUTES: Record<string, Route> = { '': 'home', '#/': 'home', '#/log': 'log', '#/tags': 'tags' }

const current = (): Route => ROUTES[window.location.hash] ?? 'home'

/**
 * Hash routing: GitHub Pages has no server rewrites, so the path never changes
 * and a reload on any screen loads index.html.
 */
export function useHashRoute(): Route {
  const [route, setRoute] = useState(current)
  useEffect(() => {
    const onChange = () => setRoute(current())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const hrefFor = (route: Route): string => (route === 'home' ? '#/' : `#/${route}`)
