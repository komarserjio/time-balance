import { useEffect, useState } from 'react'
import type { SessionLog } from '../domain'
import type { Repository } from '../storage/repository'
import { BottomBar } from './BottomBar'
import { HomeScreen } from './HomeScreen'
import { PlaceholderScreen } from './PlaceholderScreen'
import { StorageErrorScreen } from './StorageErrorScreen'
import { useHashRoute } from './useHashRoute'

type Load = { state: 'loading' } | { state: 'ready'; log: SessionLog } | { state: 'failed' }

export function App({ openRepository }: { openRepository: () => Promise<Repository> }) {
  const route = useHashRoute()
  const [load, setLoad] = useState<Load>({ state: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let live = true
    openRepository()
      .then((repository) => repository.loadSessionLog())
      .then(
        (log) => live && setLoad({ state: 'ready', log }),
        (error: unknown) => {
          console.error('Could not open storage', error)
          if (live) setLoad({ state: 'failed' })
        },
      )
    return () => {
      live = false
    }
  }, [openRepository, attempt])

  if (load.state === 'loading') return null

  if (load.state === 'failed') {
    return (
      <div className="app">
        <StorageErrorScreen
          onRetry={() => {
            setLoad({ state: 'loading' })
            setAttempt((n) => n + 1)
          }}
        />
      </div>
    )
  }

  return (
    <div className="app">
      {route === 'home' && <HomeScreen log={load.log} />}
      {route === 'log' && <PlaceholderScreen title="Log" />}
      {route === 'tags' && <PlaceholderScreen title="Tags" />}
      <BottomBar current={route} />
    </div>
  )
}
