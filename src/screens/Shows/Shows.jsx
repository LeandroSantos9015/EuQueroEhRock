import React, { useState, useEffect, useContext } from 'react'
import { ConfigContext } from '../../App.jsx'
import './Shows.css'

function formatarData(dataStr) {
  const d = new Date(dataStr + 'T00:00:00')
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
}

function getDiaSemana(dataStr) {
  const d = new Date(dataStr + 'T00:00:00')
  return d.toLocaleDateString('pt-BR', { weekday: 'long' })
}

export default function Shows() {
  const config = useContext(ConfigContext)
  const [shows, setShows] = useState([])
  const hoje = new Date().toISOString().split('T')[0]

  useEffect(() => {
    fetch('/shows.json')
      .then(r => r.json())
      .then(data => setShows(Array.isArray(data) ? data : []))
      .catch(() => setShows([]))
  }, [])

  const showsFuturos = shows.filter(s => s.data >= hoje).sort((a, b) => a.data.localeCompare(b.data))
  const showsPassados = shows.filter(s => s.data < hoje).sort((a, b) => b.data.localeCompare(a.data))

  return (
    <div className="shows-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Agenda de Shows</h1>
          <div className="divider" />
          <p className="page-subtitle">Venha nos ver ao vivo!</p>
        </div>

        {/* Próximos */}
        <div className="shows-section">
          <h2 className="shows-section-title">
            <span className="badge badge-red">Próximos Shows</span>
          </h2>

          {showsFuturos.length === 0 ? (
            <div className="empty-state">
              <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
                <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
              </svg>
              <p>Nenhum show confirmado em breve. Fique ligado!</p>
            </div>
          ) : (
            <div className="shows-lista">
              {showsFuturos.map((show, i) => (
                <div className="show-card show-futuro" key={i}>
                  <div className="show-data">
                    <span className="show-dia">{show.data.split('-')[2]}</span>
                    <span className="show-mes">
                      {new Date(show.data + 'T00:00:00').toLocaleDateString('pt-BR', { month: 'short' })}
                    </span>
                  </div>
                  <div className="show-info">
                    <h3>{show.titulo || show.local}</h3>
                    <p className="show-local">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                      </svg>
                      {show.local}
                    </p>
                    <p className="show-dia-semana">{getDiaSemana(show.data)} • {formatarData(show.data)}</p>
                    {show.horario && <p className="show-horario">🕐 {show.horario}</p>}
                    {show.descricao && <p className="show-descricao">{show.descricao}</p>}
                  </div>
                  <div className="show-acoes">
                    {config?.whatsapp && (
                      <a
                        href={`https://wa.me/${config.whatsapp}?text=Olá! Vi o show de ${formatarData(show.data)} em ${show.local} e gostaria de mais informações.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline show-btn"
                      >
                        Informações
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Passados */}
        {showsPassados.length > 0 && (
          <div className="shows-section">
            <h2 className="shows-section-title">
              <span className="badge badge-gray">Shows Realizados</span>
            </h2>
            <div className="shows-lista">
              {showsPassados.map((show, i) => (
                <div className="show-card show-passado" key={i}>
                  <div className="show-data">
                    <span className="show-dia">{show.data.split('-')[2]}</span>
                    <span className="show-mes">
                      {new Date(show.data + 'T00:00:00').toLocaleDateString('pt-BR', { month: 'short' })}
                    </span>
                  </div>
                  <div className="show-info">
                    <h3>{show.titulo || show.local}</h3>
                    <p className="show-local">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                      </svg>
                      {show.local}
                    </p>
                    <p className="show-dia-semana">{formatarData(show.data)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
