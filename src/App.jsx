import React, { createContext, useContext, useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Home from './screens/Home/Home.jsx'
import Fotos from './screens/Fotos/Fotos.jsx'
import Videos from './screens/Videos/Videos.jsx'
import Shows from './screens/Shows/Shows.jsx'
import Contato from './screens/Contato/Contato.jsx'
import Admin from './screens/Admin/Admin.jsx'
import AdminLogin from './screens/Admin/AdminLogin.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'

export const ConfigContext = createContext(null)

function PrivateRoute({ children }) {
  const logado = sessionStorage.getItem('admin_auth') === 'true'
  return logado ? children : <Navigate to="/admin/login" replace />
}

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default function App() {
  const [config, setConfig] = useState(null)

  useEffect(() => {
    fetch('/config.json')
      .then(r => r.json())
      .then(data => setConfig(data))
      .catch(() => setConfig({}))
  }, [])

  if (!config) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#0a0a0a', color: '#e63946' }}>
        <span style={{ fontSize: '1.2rem', fontFamily: 'Rajdhani, sans-serif' }}>Carregando...</span>
      </div>
    )
  }

  return (
    <ConfigContext.Provider value={config}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/fotos" element={<Layout><Fotos /></Layout>} />
          <Route path="/videos" element={<Layout><Videos /></Layout>} />
          <Route path="/shows" element={<Layout><Shows /></Layout>} />
          <Route path="/contato" element={<Layout><Contato /></Layout>} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/*" element={<PrivateRoute><Admin /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigContext.Provider>
  )
}
