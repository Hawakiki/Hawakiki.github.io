import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '98.css/dist/98.css'
import './win95.css'
import Computer from './Computer.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Computer />
  </StrictMode>,
)
