import { useState } from 'react'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [modoClaro, setModoClaro] = useState(false)

  function enviarLogin(event) {
    event.preventDefault()

    if (email === '' || senha === '') {
      setMensagem('Preencha o e-mail e a senha.')
      return
    }

    setMensagem('Login demonstrativo realizado com sucesso!')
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

        <p>Acesse sua área de aluno</p>

        <form onSubmit={enviarLogin}>
          <label htmlFor="email">E-mail</label>

          <input
            id="email"
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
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
          Ainda não possui uma conta? Fale com a academia.
        </p>
      </section>
    </main>
  )
}

export default Login
