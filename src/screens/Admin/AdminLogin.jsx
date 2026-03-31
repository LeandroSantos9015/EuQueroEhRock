import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Admin.css'

// Senha simples configurável — altere aqui
const SENHA_ADMIN = 'banda@2024'

export default function AdminLogin() {
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  function handleLogin(e) {
    e.preventDefault()
    if (senha === SENHA_ADMIN) {
      sessionStorage.setItem('admin_auth', 'true')
      navigate('/admin')
    } else {
      setErro('Senha incorreta.')
      setSenha('')
    }
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h1>Área Administrativa</h1>
        <p>Digite a senha para acessar</p>
        <form onSubmit={handleLogin}>
          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={e => { setSenha(e.target.value); setErro('') }}
            autoFocus
          />
          {erro && <span className="erro">{erro}</span>}
          <button type="submit" className="btn btn-primary btn-full">Entrar</button>
        </form>
      </div>
    </div>
  )
}
