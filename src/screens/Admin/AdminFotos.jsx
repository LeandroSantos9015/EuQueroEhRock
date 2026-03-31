import React, { useState, useEffect, useRef } from 'react'

// ⚠️ Configure sua chave da API do ImgBB aqui
const IMGBB_API_KEY = '861165f8b2c834d40741c1d73e28163a'

const STORAGE_KEY = 'banda_fotos'

function carregarFotos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function salvarFotos(fotos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fotos))
}

async function uploadImgBB(base64) {
  // Remove o prefixo data:image/...;base64, se presente
  const imagemPura = base64.includes(',') ? base64.split(',')[1] : base64

  const formData = new FormData()
  formData.append('image', imagemPura)
  formData.append('key', IMGBB_API_KEY)

  const resp = await fetch('https://api.imgbb.com/1/upload', {
    method: 'POST',
    body: formData,
  })

  if (!resp.ok) throw new Error('Falha no upload para ImgBB')

  const data = await resp.json()
  if (!data.success) throw new Error(data.error?.message || 'Erro no ImgBB')

  return data.data.url
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = e => resolve(e.target.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export default function AdminFotos() {
  const [fotos, setFotos] = useState([])
  const [uploading, setUploading] = useState(false)
  const [progresso, setProgresso] = useState('')
  const [erro, setErro] = useState('')
  const [titulo, setTitulo] = useState('')
  const inputRef = useRef()

  useEffect(() => {
    setFotos(carregarFotos())
  }, [])

  async function handleFileChange(e) {
    const arquivos = Array.from(e.target.files)
    if (arquivos.length === 0) return

    setUploading(true)
    setErro('')
    const novasFotos = [...fotos]

    for (let i = 0; i < arquivos.length; i++) {
      const arquivo = arquivos[i]
      setProgresso(`Enviando ${i + 1} de ${arquivos.length}...`)

      try {
        const base64 = await fileToBase64(arquivo)
        const url = await uploadImgBB(base64)
        novasFotos.push({
          url,
          titulo: titulo || arquivo.name.replace(/\.[^.]+$/, ''),
          adicionadoEm: new Date().toISOString(),
        })
        setTitulo('')
      } catch (err) {
        setErro(`Erro ao enviar "${arquivo.name}": ${err.message}`)
      }
    }

    salvarFotos(novasFotos)
    setFotos([...novasFotos])
    setUploading(false)
    setProgresso('')
    if (inputRef.current) inputRef.current.value = ''
  }

  function removerFoto(index) {
    if (!confirm('Remover esta foto?')) return
    const novas = fotos.filter((_, i) => i !== index)
    salvarFotos(novas)
    setFotos(novas)
  }

  function exportarJson() {
    const conteudo = JSON.stringify(fotos, null, 2)
    const blob = new Blob([conteudo], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'fotos.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2>Gerenciar Fotos</h2>
        <div className="admin-section-actions">
          <button className="btn-export" onClick={exportarJson}>
            ⬇ Exportar fotos.json
          </button>
        </div>
      </div>

      <div className="admin-info-box">
        <strong>Como publicar as fotos no site:</strong>
        <ol>
          <li>Adicione as fotos aqui (elas ficam salvas neste navegador)</li>
          <li>Clique em <strong>"Exportar fotos.json"</strong></li>
          <li>Substitua o arquivo <code>/public/fotos.json</code> no servidor pelo arquivo baixado</li>
        </ol>
      </div>

      <div className="upload-area">
        <div className="upload-campo">
          <input
            type="text"
            placeholder="Título (opcional, será aplicado à próxima foto)"
            value={titulo}
            onChange={e => setTitulo(e.target.value)}
            className="admin-input"
          />
          <label className={`upload-label ${uploading ? 'disabled' : ''}`}>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              disabled={uploading}
              style={{ display: 'none' }}
            />
            {uploading ? progresso : '+ Selecionar fotos para upload'}
          </label>
        </div>
        {erro && <p className="admin-erro">{erro}</p>}
      </div>

      {fotos.length === 0 ? (
        <p className="admin-vazio">Nenhuma foto adicionada ainda.</p>
      ) : (
        <div className="fotos-admin-grid">
          {fotos.map((foto, i) => (
            <div key={i} className="foto-admin-item">
              <img src={foto.url} alt={foto.titulo} loading="lazy" />
              <div className="foto-admin-info">
                <span>{foto.titulo}</span>
                <button className="btn-danger" onClick={() => removerFoto(i)}>✕</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
