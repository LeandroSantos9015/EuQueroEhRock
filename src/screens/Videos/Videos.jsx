import React, { useState, useEffect } from 'react'
import './Videos.css'

function extrairIdYoutube(url) {
  const regexes = [
    /youtu\.be\/([^?&\s]+)/,
    /youtube\.com\/watch\?v=([^?&\s]+)/,
    /youtube\.com\/embed\/([^?&\s]+)/,
    /youtube\.com\/shorts\/([^?&\s]+)/,
  ]
  for (const regex of regexes) {
    const match = url.match(regex)
    if (match) return match[1]
  }
  return null
}

export default function Videos() {
  const [videos, setVideos] = useState([])
  const [videoAtivo, setVideoAtivo] = useState(null)

  useEffect(() => {
    fetch('/videos.json')
      .then(r => r.json())
      .then(data => {
        const lista = Array.isArray(data) ? data : []
        setVideos(lista)
        if (lista.length > 0) setVideoAtivo(lista[0])
      })
      .catch(() => setVideos([]))
  }, [])

  return (
    <div className="videos-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Vídeos</h1>
          <div className="divider" />
          <p className="page-subtitle">Assista nossas apresentações</p>
        </div>

        {videos.length === 0 ? (
          <div className="empty-state">
            <svg viewBox="0 0 24 24" fill="currentColor" width="64" height="64">
              <path d="M21.593 7.203a2.506 2.506 0 00-1.762-1.766C18.265 5.007 12 5 12 5s-6.264-.007-7.831.404a2.56 2.56 0 00-1.766 1.778c-.413 1.566-.417 4.814-.417 4.814s-.004 3.264.406 4.814c.23.857.905 1.534 1.763 1.765 1.582.43 7.83.437 7.83.437s6.265.007 7.831-.403a2.515 2.515 0 001.767-1.763c.414-1.565.417-4.812.417-4.812s.02-3.265-.407-4.831zM9.996 15.005l.005-6 5.207 3.005-5.212 2.995z"/>
            </svg>
            <p>Nenhum vídeo ainda. Adicione na área administrativa!</p>
          </div>
        ) : (
          <div className="videos-layout">
            {videoAtivo && (
              <div className="video-player">
                <div className="video-embed">
                  <iframe
                    src={`https://www.youtube.com/embed/${extrairIdYoutube(videoAtivo.url)}?autoplay=1&rel=0`}
                    title={videoAtivo.titulo}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="video-info">
                  <h2>{videoAtivo.titulo}</h2>
                  {videoAtivo.descricao && <p>{videoAtivo.descricao}</p>}
                </div>
              </div>
            )}

            <div className="videos-lista">
              {videos.map((v, i) => {
                const id = extrairIdYoutube(v.url)
                return (
                  <div
                    key={i}
                    className={`video-thumb ${videoAtivo === v ? 'active' : ''}`}
                    onClick={() => setVideoAtivo(v)}
                  >
                    <div className="video-thumb-img">
                      {id ? (
                        <img
                          src={`https://img.youtube.com/vi/${id}/mqdefault.jpg`}
                          alt={v.titulo}
                        />
                      ) : (
                        <div className="video-thumb-placeholder" />
                      )}
                      <div className="video-thumb-play">▶</div>
                    </div>
                    <div className="video-thumb-info">
                      <span>{v.titulo}</span>
                      {v.descricao && <small>{v.descricao}</small>}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
