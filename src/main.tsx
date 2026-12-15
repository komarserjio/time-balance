import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerServiceWorker } from './pwa/registerServiceWorker'
import { openRepository, requestPersistentStorage } from './storage/repository'
import { App } from './ui/App'
import './ui/styles.css'

void requestPersistentStorage()
registerServiceWorker()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App openRepository={() => openRepository()} />
  </StrictMode>,
)
