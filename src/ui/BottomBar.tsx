import { hrefFor, type Route } from './useHashRoute'

const ITEMS: { route: Route; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'log', label: 'Log' },
  { route: 'tags', label: 'Tags' },
]

export function BottomBar({ current }: { current: Route }) {
  return (
    <nav className="bottom-bar" aria-label="Screens">
      {ITEMS.map(({ route, label }) => (
        <a key={route} href={hrefFor(route)} aria-current={route === current ? 'page' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  )
}
