import React, { useState } from 'react'
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import AdminFotos from './AdminFotos.jsx'
import AdminVideos from './AdminVideos.jsx'
import AdminShows from './AdminShows.jsx'
import './Admin.css'

export default function Admin() {
  const location = useLocation()
  const navigate = useNavigate()

  function logout() {
    sessionStorage.removeItem('admin_auth')
    navigate('/admin/login')
  }

  const abas = [
    { path: '/admin', label: 'Fotos', exact: true },
    { path: '/admin/videos', label: 'Vídeos' },
    { path: '/admin/shows', label: 'Shows' },
  ]

  return (
    <div className="admin-page">
      <div className="admin-header">
        <span className="admin-titulo">Painel Administrativo</span>
        <div className="admin-header-right">
          <Link to="/" className="admin-link-site">← Ver site</Link>
          <button className="btn-logout" onClick={logout}>Sair</button>
        </div>
      </div>

      <div className="admin-nav">
        {abas.map(aba => {
          const ativo = aba.exact
            ? location.pathname === aba.path
            : location.pathname.startsWith(aba.path)
          return (
            <Link key={aba.path} to={aba.path} className={`admin-tab ${ativo ? 'active' : ''}`}>
              {aba.label}
            </Link>
          )
        })}
      </div>

      <div className="admin-content">
        <Routes>
          <Route index element={<AdminFotos />} />
          <Route path="videos" element={<AdminVideos />} />
          <Route path="shows" element={<AdminShows />} />
        </Routes>
      </div>
    </div>
  )
}
