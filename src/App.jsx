import { useState } from 'react'
import './App.css'
import Modalidades from './pages/Modalidades'
import Planos from './pages/Planos'

function App() {
  const [feedback, setFeedback] = useState('')

  function mostrarFeedback(mensagem) {
    setFeedback(mensagem)
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Sparta Academia - início">
          <span className="brand-mark">S</span>
          <span>SPARTA<span className="brand-dot">.</span></span>
        </a>

        <nav className="site-nav" aria-label="Navegação principal">
          <a href="#inicio">Início</a>
          <a href="#planos">Planos</a>
          <a href="#modalidades">Modalidades</a>
        </nav>

        <a className="header-cta" href="#planos">Começar agora <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Treine no seu ritmo</p>
            <h1>Seu corpo.<br /><span>Sua melhor</span><br />versão.</h1>
            <p className="hero-text">
              Estrutura completa, profissionais que acompanham de verdade e modalidades para transformar treino em hábito.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#planos">Conheça os planos <span aria-hidden="true">→</span></a>
              <a className="button button-ghost" href="#modalidades">Ver modalidades</a>
            </div>
            <div className="hero-stats" aria-label="Destaques da academia">
              <div><strong>24h</strong><span>por dia</span></div>
              <div><strong>+6</strong><span>modalidades</span></div>
              <div><strong>100%</strong><span>foco em você</span></div>
            </div>
          </div>

          <div className="hero-art" aria-label="Ilustração abstrata da identidade visual Sparta">
            <div className="art-ring art-ring-one" />
            <div className="art-ring art-ring-two" />
            <div className="art-slice art-slice-red" />
            <div className="art-slice art-slice-orange" />
            <div className="art-slice art-slice-yellow" />
            <div className="art-core">SPARTA<span>.</span></div>
            <span className="art-label art-label-top">FORÇA</span>
            <span className="art-label art-label-bottom">FOCO · CONSTÂNCIA</span>
          </div>
        </section>

        <Planos onChoose={mostrarFeedback} />
        <Modalidades onDetails={mostrarFeedback} />
      </main>

      <footer className="site-footer">
        <p><strong>SPARTA<span>.</span></strong> Treino inteligente. Resultado real.</p>
        <p>© 2026 Sparta Academia</p>
      </footer>

      {feedback && (
        <div className="feedback-toast" role="status">
          <span className="feedback-icon" aria-hidden="true">✓</span>
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')} aria-label="Fechar aviso">×</button>
        </div>
      )}
    </div>
  )
}

export default App
