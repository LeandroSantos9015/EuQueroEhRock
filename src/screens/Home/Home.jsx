import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ConfigContext } from '../../App.jsx'
import './Home.css'

export default function Home() {
  const config = useContext(ConfigContext)

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-titulo">{config?.nomeBanda || 'BANDA'}</h1>
          <p className="hero-subtitulo">{config?.descricao || ''}</p>
          <div className="hero-btns">
            <Link to="/shows" className="btn btn-primary">Ver Shows</Link>
            <Link to="/videos" className="btn btn-outline">Assistir Vídeos</Link>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <span />
        </div>
      </section>

      {/* Integrantes */}
      <section className="section section-dark">
        <div className="container">
          <h2 className="page-title">A Banda</h2>
          <div className="divider" />
          <p className="page-subtitle">{config?.cidade || ''}</p>

          <div className="integrantes-grid">
            {(config?.integrantes || []).map((m, i) => (
              <div className="integrante-card" key={i}>
                <div className="integrante-avatar">
                  {m.foto ? (
                    <img src={m.foto} alt={m.nome} />
                  ) : (
                    <div className="integrante-avatar-placeholder">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
                        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                      </svg>
                    </div>
                  )}
                </div>
                <h3>{m.nome}</h3>
                <p>{m.instrumento}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container cta-inner">
          <h2>Quer nos contratar?</h2>
          <p>Entre em contato conosco para shows, eventos e cachês.</p>
          <Link to="/contato" className="btn btn-primary">Fale Conosco</Link>
        </div>
      </section>
    </div>
  )
}
