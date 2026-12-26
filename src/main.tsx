import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/fonts.css'
import './styles/index.css'
import App from './App.tsx'
import { CloudProvider } from './cloud/CloudProvider'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { clearSharedFiles } from './share/sharedFiles'

const root = document.getElementById('root')
if (!root) throw new Error('Elemento #root não encontrado')

void clearSharedFiles()

createRoot(root).render(
  <StrictMode>
    <ErrorBoundary>
      <CloudProvider>
        <App />
      </CloudProvider>
    </ErrorBoundary>
  </StrictMode>,
)
