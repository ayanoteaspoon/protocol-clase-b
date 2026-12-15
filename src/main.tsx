import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppInstall } from '@teaspoonlabs/protocol-apds'
import '@teaspoonlabs/protocol-apds/styles.css'
import './index.css'
import App from './App'
import { swUpdater } from '@/lib/sw-update'

swUpdater.init()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppInstall.Provider>
      <App />
    </AppInstall.Provider>
  </StrictMode>
)
