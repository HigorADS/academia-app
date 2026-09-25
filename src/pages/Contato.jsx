import { useState } from 'react'
import './Contato.css'

function Contato() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [assunto, setAssunto] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [aviso, setAviso] = useState('')
  const [modoEscuro, setModoEscuro] = useState(false)

  function enviarFormulario(event) {
    event.preventDefault()

    if (
      nome === '' ||
      email === '' ||
      assunto === '' ||
      mensagem === ''
    ) {
      setAviso('Preencha todos os campos antes de enviar.')
      return
    }

    setAviso('Mensagem enviada com sucesso! A Sparta agradece o contato.')

    setNome('')
    setEmail('')
    setAssunto('')
    setMensagem('')
  }

  function alternarTema() {
    setModoEscuro(!modoEscuro)
  }

  return (
    <main className={`contato-page ${modoEscuro ? 'dark-mode' : ''}`}>
      <button
        className="contato-theme-button"
        type="button"
        onClick={alternarTema}
        aria-label="Alternar entre modo claro e escuro"
      >
        {modoEscuro ? '☀️' : '🌙'}
      </button>

      <section className="contato-container">
        <div className="contato-informacoes">
          <span className="contato-subtitulo">FALE CONOSCO</span>

          <h1>
            ENTRE EM <span>CONTATO</span>
          </h1>

          <p>
            Tem alguma dúvida, sugestão ou precisa de mais informações?
            Envie uma mensagem para a equipe Sparta.
          </p>

          <div className="contato-detalhes">
            <div className="contato-detalhe">
              <strong>ENDEREÇO</strong>
              <span>Rua da Academia, 100</span>
              <span>São Paulo - SP</span>
            </div>

            <div className="contato-detalhe">
              <strong>TELEFONE</strong>
              <span>(11) 99999-9999</span>
            </div>

            <div className="contato-detalhe">
              <strong>E-MAIL</strong>
              <span>contato@sparta.com</span>
            </div>
          </div>
        </div>

        <div className="contato-card">
          <h2>ENVIE SUA MENSAGEM</h2>

          <form onSubmit={enviarFormulario}>
            <label htmlFor="nome">Nome</label>

            <input
              id="nome"
              type="text"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
            />

            <label htmlFor="email">E-mail</label>

            <input
              id="email"
              type="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <label htmlFor="assunto">Assunto</label>

            <input
              id="assunto"
              type="text"
              placeholder="Digite o assunto"
              value={assunto}
              onChange={(event) => setAssunto(event.target.value)}
            />

            <label htmlFor="mensagem">Mensagem</label>

            <textarea
              id="mensagem"
              placeholder="Digite sua mensagem"
              value={mensagem}
              onChange={(event) => setMensagem(event.target.value)}
            />

            <button className="contato-submit-button" type="submit">
              Enviar mensagem
            </button>
          </form>

          {aviso !== '' && (
            <p className="contato-aviso">{aviso}</p>
          )}
        </div>
      </section>
    </main>
  )
}

export default Contato
