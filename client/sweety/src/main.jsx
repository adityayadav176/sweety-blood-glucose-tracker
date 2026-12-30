import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from './context/AuthContext.jsx'
import { ReadingProvider } from './context/ReadingContext.jsx'
import { ReportProvider } from './context/ReportContext.jsx'
import { TitleProvider } from './context/TitleContext.jsx'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <TitleProvider>
  <AuthProvider>
    <ReportProvider>
    <ReadingProvider>
    <App />
    </ReadingProvider>
    </ReportProvider>
  </AuthProvider>
  </TitleProvider>
  </BrowserRouter>
)
