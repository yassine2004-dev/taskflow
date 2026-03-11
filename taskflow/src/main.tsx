import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './fearutres/auth/AuthContext'

console.log('main.tsx loaded');
const rootElement = document.getElementById('root');
console.log('root element:', rootElement);

createRoot(rootElement!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
