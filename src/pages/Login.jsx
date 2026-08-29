import { useState } from 'react'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mensagem, setMensagem] = useState('')

  function enviarLogin(event) {
    event.preventDefault()

    if (email === '' || senha === '') {
      setMensagem('Preencha o e-mail e a senha.')
      return
    }

    setMensagem('Login demonstrativo realizado com sucesso!')
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <h1>SPARTA</h1>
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

          <button type="submit">Entrar</button>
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
