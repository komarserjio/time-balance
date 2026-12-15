import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { openRepository, requestPersistentStorage } from './storage/repository'
import { App } from './ui/App'
import './ui/styles.css'

void requestPersistentStorage()

const repository = await openRepository()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App repository={repository} />
  </StrictMode>,
)
