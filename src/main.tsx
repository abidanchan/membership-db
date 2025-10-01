import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { BrandThemeProvider } from './components/BrandThemeProvider'
import { AuthProvider } from './lib/AuthProvider'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <BrandThemeProvider>
        <App />
      </BrandThemeProvider>
    </AuthProvider>
  </React.StrictMode>,
)
