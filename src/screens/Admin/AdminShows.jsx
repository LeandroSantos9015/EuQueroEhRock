import React, { useState, useEffect } from 'react'

const STORAGE_KEY = 'banda_shows'

function carregarShows() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function salvarShows(shows) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(shows))
}

export default function AdminShows() {
  const [shows, setShows] = useState([])
  const [form, setForm] = useState({ data: '', titulo: '', local: '', horario: '', descricao: '' })
  const [erro, setErro] = useState('')

  useEffect(() => {
    setShows(carregarShows())
  }, [])

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setErro('')
  }

  function adicionar(e) {
    e.preventDefault()
    if (!form.data) { setErro('Informe a data'); return }
    if (!form.local.trim()) { setErro('Informe o local'); return }

    const novo = { ...form, titulo: form.titulo.trim(), local: form.local.trim(), adicionadoEm: new Date().toISOString() }
    const novos = [...shows, novo].sort((a, b) => b.data.localeCompare(a.data))
    salvarShows(novos)
    setShows(novos)
    setForm({ data: '', titulo: '', local: '', horario: '', descricao: '' })
  }

  function remover(index) {
    if (!confirm('Remover este show?')) return
    const novos = shows.filter((_, i) => i !== index)
    salvarShows(novos)
    setShows(novos)
  }

  function exportarJson() {
    const conteudo = JSON.stringify(shows, null, 2)
    const blob = new Blob([conteudo], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'shows.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const hoje = new Date().toISOString().split('T')[0]

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2>Gerenciar Shows</h2>
        <button className="btn-export" onClick={exportarJson}>⬇ Exportar shows.json</button>
      </div>

      <div className="admin-info-box">
        <strong>Como publicar a agenda no site:</strong>
        <ol>
          <li>Adicione os shows aqui</li>
          <li>Clique em <strong>"Exportar shows.json"</strong></li>
          <li>Substitua o arquivo <code>/public/shows.json</code> no servidor</li>
        </ol>
      </div>

      <form className="admin-form" onSubmit={adicionar}>
        <h3>Adicionar Show</h3>
        <div className="form-row">
          <div className="form-group">
            <label>Data *</label>
            <input type="date" name="data" className="admin-input" value={form.data} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Horário</label>
            <input type="time" name="horario" className="admin-input" value={form.horario} onChange={handleChange} />
          </div>
        </div>
        <div className="form-group">
          <label>Título do evento (opcional)</label>
          <input
            type="text"
            name="titulo"
            className="admin-input"
            placeholder="Ex: Festival de Verão"
            value={form.titulo}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Local / Venue *</label>
          <input
            type="text"
            name="local"
            className="admin-input"
            placeholder="Ex: Bar do Rock, São Paulo - SP"
            value={form.local}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Descrição (opcional)</label>
          <input
            type="text"
            name="descricao"
            className="admin-input"
            placeholder="Informações adicionais"
            value={form.descricao}
            onChange={handleChange}
          />
        </div>
        {erro && <p className="admin-erro">{erro}</p>}
        <button type="submit" className="btn btn-primary">Adicionar Show</button>
      </form>

      {shows.length === 0 ? (
        <p className="admin-vazio">Nenhum show adicionado ainda.</p>
      ) : (
        <div className="shows-admin-lista">
          {shows.map((s, i) => (
            <div key={i} className={`show-admin-item ${s.data < hoje ? 'passado' : ''}`}>
              <div className="show-admin-data">
                <span>{s.data}</span>
                {s.horario && <small>{s.horario}</small>}
              </div>
              <div className="show-admin-info">
                {s.titulo && <strong>{s.titulo} — </strong>}
                <span>{s.local}</span>
                {s.descricao && <small>{s.descricao}</small>}
              </div>
              {s.data < hoje && <span className="tag-passado">Realizado</span>}
              <button className="btn-danger" onClick={() => remover(i)}>✕</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
