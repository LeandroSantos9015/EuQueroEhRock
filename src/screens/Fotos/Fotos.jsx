import React, { useState, useEffect } from 'react'
import './Fotos.css'

export default function Fotos() {
  const [fotos, setFotos] = useState([])
  const [fotoSelecionada, setFotoSelecionada] = useState(null)

  useEffect(() => {
    fetch('/fotos.json')
      .then(r => r.json())
      .then(data => setFotos(Array.isArray(data) ? data : []))
      .catch(() => setFotos([]))
  }, [])

  return (
    <div className="fotos-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Galeria de Fotos</h1>
          <div className="divider" />
          <p className="page-subtitle">Momentos inesquecíveis em cena</p>
        </div>

        {fotos.length === 0 ? (
          <div className="empty-state">
            <svg viewBox="0 0 24 24" fill="currentColor" width="64" height="64">
              <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
            </svg>
            <p>Nenhuma foto ainda. Adicione na área administrativa!</p>
          </div>
        ) : (
          <div className="fotos-grid">
            {fotos.map((foto, i) => (
              <div
                key={i}
                className="foto-item"
                onClick={() => setFotoSelecionada(foto)}
              >
                <img src={foto.url} alt={foto.titulo || `Foto ${i + 1}`} loading="lazy" />
                {foto.titulo && <div className="foto-overlay"><span>{foto.titulo}</span></div>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {fotoSelecionada && (
        <div className="lightbox" onClick={() => setFotoSelecionada(null)}>
          <button className="lightbox-close" onClick={() => setFotoSelecionada(null)}>✕</button>
          <img
            src={fotoSelecionada.url}
            alt={fotoSelecionada.titulo || 'Foto'}
            onClick={e => e.stopPropagation()}
          />
          {fotoSelecionada.titulo && (
            <p className="lightbox-titulo" onClick={e => e.stopPropagation()}>
              {fotoSelecionada.titulo}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
