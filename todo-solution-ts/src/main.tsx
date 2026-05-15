import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App'

// The non-null assertion (!) tells TypeScript we're certain
// #root exists in index.html — it won't be null at runtime.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
