import { useState } from 'react'
import './Contato.css'

function Contato() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [aviso, setAviso] = useState('')

  function enviarFormulario(event) {
    event.preventDefault()

    if (nome === '' || email === '' || mensagem === '') {
      setAviso('Preencha todos os campos.')
      return
    }

    setAviso('Mensagem enviada com sucesso!')
    setNome('')
    setEmail('')
    setMensagem('')
  }

  return (
    <main className="contato-page">
      <section className="contato-card">
        <h1>Entre em contato</h1>
        <p>Fale com a equipe da SPARTA.</p>

        <form onSubmit={enviarFormulario}>
          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            type="text"
            placeholder="Digite seu nome"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
          />

          <label htmlFor="email-contato">E-mail</label>
          <input
            id="email-contato"
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <label htmlFor="mensagem">Mensagem</label>
          <textarea
            id="mensagem"
            placeholder="Digite sua mensagem"
            rows="5"
            value={mensagem}
            onChange={(event) => setMensagem(event.target.value)}
          ></textarea>

          <button type="submit">Enviar mensagem</button>
        </form>

        {aviso !== '' && (
          <p className="contato-message">{aviso}</p>
        )}
      </section>
    </main>
  )
}

export default Contato
