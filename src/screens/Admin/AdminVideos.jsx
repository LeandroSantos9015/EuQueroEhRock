import React, { useState, useEffect } from 'react'

const STORAGE_KEY = 'banda_videos'

function carregarVideos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function salvarVideos(videos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(videos))
}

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

export default function AdminVideos() {
  const [videos, setVideos] = useState([])
  const [url, setUrl] = useState('')
  const [titulo, setTitulo] = useState('')
  const [descricao, setDescricao] = useState('')
  const [erro, setErro] = useState('')

  useEffect(() => {
    setVideos(carregarVideos())
  }, [])

  function adicionar(e) {
    e.preventDefault()
    setErro('')
    if (!url.trim()) { setErro('Informe o link do YouTube'); return }
    if (!titulo.trim()) { setErro('Informe o título'); return }
    const id = extrairIdYoutube(url.trim())
    if (!id) { setErro('Link do YouTube inválido'); return }

    const novoVideo = { url: url.trim(), titulo: titulo.trim(), descricao: descricao.trim(), adicionadoEm: new Date().toISOString() }
    const novos = [...videos, novoVideo]
    salvarVideos(novos)
    setVideos(novos)
    setUrl('')
    setTitulo('')
    setDescricao('')
  }

  function remover(index) {
    if (!confirm('Remover este vídeo?')) return
    const novos = videos.filter((_, i) => i !== index)
    salvarVideos(novos)
    setVideos(novos)
  }

  function exportarJson() {
    const conteudo = JSON.stringify(videos, null, 2)
    const blob = new Blob([conteudo], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'videos.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2>Gerenciar Vídeos</h2>
        <button className="btn-export" onClick={exportarJson}>⬇ Exportar videos.json</button>
      </div>

      <div className="admin-info-box">
        <strong>Como publicar os vídeos no site:</strong>
        <ol>
          <li>Adicione os links do YouTube aqui</li>
          <li>Clique em <strong>"Exportar videos.json"</strong></li>
          <li>Substitua o arquivo <code>/public/videos.json</code> no servidor</li>
        </ol>
      </div>

      <form className="admin-form" onSubmit={adicionar}>
        <h3>Adicionar Vídeo</h3>
        <input
          className="admin-input"
          placeholder="Link do YouTube (ex: https://youtu.be/xxxxxxxxxxx)"
          value={url}
          onChange={e => { setUrl(e.target.value); setErro('') }}
        />
        <input
          className="admin-input"
          placeholder="Título *"
          value={titulo}
          onChange={e => setTitulo(e.target.value)}
        />
        <input
          className="admin-input"
          placeholder="Descrição (opcional)"
          value={descricao}
          onChange={e => setDescricao(e.target.value)}
        />
        {erro && <p className="admin-erro">{erro}</p>}
        <button type="submit" className="btn btn-primary">Adicionar</button>
      </form>

      {videos.length === 0 ? (
        <p className="admin-vazio">Nenhum vídeo adicionado ainda.</p>
      ) : (
        <div className="videos-admin-lista">
          {videos.map((v, i) => {
            const id = extrairIdYoutube(v.url)
            return (
              <div key={i} className="video-admin-item">
                {id && (
                  <img
                    src={`https://img.youtube.com/vi/${id}/mqdefault.jpg`}
                    alt={v.titulo}
                    className="video-admin-thumb"
                  />
                )}
                <div className="video-admin-info">
                  <strong>{v.titulo}</strong>
                  <span>{v.url}</span>
                  {v.descricao && <small>{v.descricao}</small>}
                </div>
                <button className="btn-danger" onClick={() => remover(i)}>✕</button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
