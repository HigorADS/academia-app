import { useState } from 'react'
import './Login.css'

function Login({ onLoginSucesso }) {
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [modoClaro, setModoClaro] = useState(false)

  function enviarLogin(event) {
    event.preventDefault()

    if (usuario === '' || senha === '') {
      setMensagem('Preencha o usuário e a senha.')
      return
    }

    if (usuario === '111' && senha === '111') {
      onLoginSucesso('dashboard')
      return
    }

    if (usuario === 'xxx' && senha === 'xxx') {
      onLoginSucesso('admin')
      return
    }

    setMensagem('Usuário ou senha inválidos.')
  }

  function alternarTema() {
    setModoClaro(!modoClaro)
  }

  return (
    <main className={`login-page ${modoClaro ? 'light-mode' : ''}`}>
      <button
        className="theme-button"
        type="button"
        onClick={alternarTema}
        aria-label="Alternar entre modo claro e escuro"
      >
        {modoClaro ? '🌙' : '☀️'}
      </button>

      <section className="login-card">
        <h1 className="login-logo">
          SPARTA<span>.</span>
        </h1>

        <h2>Entrar na sua conta</h2>

        <p>Acesse sua área de aluno ou administrativa</p>

        <form onSubmit={enviarLogin}>
          <label htmlFor="usuario">Usuário</label>

          <input
            id="usuario"
            type="text"
            placeholder="Digite seu usuário"
            value={usuario}
            onChange={(event) => setUsuario(event.target.value)}
          />

          <label htmlFor="senha">Senha</label>

          <input
            id="senha"
            type="password"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
          />

          <button className="login-button" type="submit">
            Entrar
          </button>
        </form>

        {mensagem !== '' && (
          <p className="login-message">{mensagem}</p>
        )}

        <p className="login-help">
          Acesso demonstrativo da plataforma Sparta.
        </p>
      </section>
    </main>
  )
}

export default Login
