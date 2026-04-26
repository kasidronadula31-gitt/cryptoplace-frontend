import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import CoinContextProvider from './Context/CoinContext.jsx'
import { AuthProvider } from './Context/AuthContext'   // 👈 ADD THIS

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>   {/* 👈 ADD THIS */}
        <CoinContextProvider>
          <App />
        </CoinContextProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)