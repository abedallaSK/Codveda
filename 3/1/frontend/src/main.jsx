import React from 'react'
import ReactDOM from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: 'var(--c-surface)',
              color: 'var(--c-text)',
              border: '1px solid var(--c-border2)',
              borderRadius: '12px',
              fontFamily: 'inherit',
              fontSize: '0.9rem',
              padding: '12px 18px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            },
            success: {
              iconTheme: { primary: 'var(--c-accent)', secondary: 'var(--c-surface)' },
            },
            error: {
              iconTheme: { primary: 'var(--c-danger)', secondary: 'var(--c-surface)' },
            },
          }}
        />
      </LanguageProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
