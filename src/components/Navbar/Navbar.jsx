import React, { useContext, useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ConfigContext } from '../../App.jsx'
import './Navbar.css'

export default function Navbar() {
  const config = useContext(ConfigContext)
  const location = useLocation()
  const [menuAberto, setMenuAberto] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuAberto(false)
  }, [location])

  const links = [
    { path: '/', label: 'Home' },
    { path: '/fotos', label: 'Fotos' },
    { path: '/videos', label: 'Vídeos' },
    { path: '/shows', label: 'Shows' },
    { path: '/contato', label: 'Contato' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          {config?.nomeBanda || 'BANDA'}
        </Link>

        <button
          className={`navbar-toggle ${menuAberto ? 'open' : ''}`}
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`navbar-links ${menuAberto ? 'open' : ''}`}>
          {links.map(link => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={location.pathname === link.path ? 'active' : ''}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
