import { useEffect, useState } from 'react'
import type { SessionLog } from '../domain'
import type { Repository } from '../storage/repository'
import { BottomBar } from './BottomBar'
import { HomeScreen } from './HomeScreen'
import { PlaceholderScreen } from './PlaceholderScreen'
import { useHashRoute } from './useHashRoute'

export function App({ repository }: { repository: Repository }) {
  const route = useHashRoute()
  const [log, setLog] = useState<SessionLog | null>(null)

  useEffect(() => {
    let live = true
    repository.loadSessionLog().then((loaded) => live && setLog(loaded))
    return () => {
      live = false
    }
  }, [repository])

  if (!log) return null

  return (
    <div className="app">
      {route === 'home' && <HomeScreen log={log} />}
      {route === 'log' && <PlaceholderScreen title="Log" />}
      {route === 'tags' && <PlaceholderScreen title="Tags" />}
      <BottomBar current={route} />
    </div>
  )
}
