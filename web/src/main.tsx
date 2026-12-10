import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router'

// Uygulama boyunca tek bir cache: aynı veriyi isteyen her component bunu paylaşır
const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter > <App /> / </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)
