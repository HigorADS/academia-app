import { useState } from 'react'
import './Home.css'

export default function Home({ onNavigate, isLightMode, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function fecharMenu() {
    setIsMenuOpen(false)
  }

  function irParaContato(event) {
    event.preventDefault()
    fecharMenu()
    onNavigate('contato')
  }

  function irParaLogin(event) {
    event.preventDefault()
    fecharMenu()
    onNavigate('login')
  }

  function irParaPlanos(event) {
    event.preventDefault()
    fecharMenu()
    onNavigate('planos')
  }

  function irParaModalidades(event) {
    event.preventDefault()
    fecharMenu()
    onNavigate('modalidades')
  }

  function irParaSobre(event) {
    event.preventDefault()
    fecharMenu()
    document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className={isLightMode ? 'home-container light-mode' : 'home-container'}>
      <header className="header">
        <div className="logo">SPARTA<span>.</span></div>
        <button className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen((valor) => !valor)} aria-label="Abrir menu" type="button">
          <span /><span /><span />
        </button>
        <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <a href="#inicio" className="active" onClick={fecharMenu}>INÍCIO</a>
          <a href="#sobre" onClick={irParaSobre}>SOBRE</a>
          <a href="#servicos" onClick={irParaModalidades}>SERVIÇOS</a>
          <a href="#planos" onClick={irParaPlanos}>PLANOS</a>
          <a href="#contato" onClick={irParaContato}>CONTATO</a>
          <a href="#login" onClick={irParaLogin}>ENTRAR</a>
        </nav>
        <div className="header-actions">
          <button onClick={onToggleTheme} className="theme-btn" aria-label="Alternar tema" type="button">
            {isLightMode ? '🌙' : '☀️'}
          </button>
        </div>
      </header>
      <section id="inicio" className="hero">
        <div className="hero-overlay" />
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge"><span className="pulse-dot" /> VEM SER SPARTA</div>
            <h1>SEU CORPO.<br /><span>SUA MELHOR</span><br />VERSÃO.</h1>
            <p>Mais que uma academia. Um santuário de alta performance projetado para superar os seus limites e transformar seu estilo de vida.</p>
            <div className="hero-buttons">
              <button className="btn btn-primary" type="button" onClick={() => onNavigate('login')}><span>COMEÇAR AGORA</span><div className="btn-glow" /></button>
              <button className="btn btn-outline" type="button" onClick={irParaSobre}><span>CONHEÇA A ACADEMIA</span></button>
            </div>
            <div className="hero-stats-mini">
              <div className="mini-stat-item"><strong>+10</strong><span>Anos de Elite</span></div>
              <div className="mini-stat-divider" />
              <div className="mini-stat-item"><strong>100%</strong><span>Foco em Resultados</span></div>
            </div>
          </div>
          <div className="hero-promo-card">
            <div className="promo-badge">OFERTA LIMITADA</div>
            <div className="promo-discount">50% <span>OFF</span></div>
            <h3>1ª MENSALIDADE</h3>
            <p>Garanta sua vaga hoje mesmo com desconto exclusivo na matrícula antecipada.</p>
          </div>
        </div>
      </section>
      <section id="sobre" className="about">
        <div className="about-container">
          <div className="about-text-wrapper">
            <span className="section-subtitle">QUEM SOMOS</span>
            <h2>FORJADOS PARA A <span>EXCELÊNCIA</span></h2>
            <p>A Sparta Academia nasceu da união entre tecnologia de ponta e metodologia de treino implacável. Nossa estrutura foi desenhada meticulosamente para proporcionar conforto, segurança e o máximo rendimento em cada sessão de treino.</p>
            <div className="about-features-grid">
              <div className="feature-item"><div className="feat-icon">⚡</div><div><h4>Aparelhos Modernos</h4><p>Tecnologia biomecânica avançada.</p></div></div>
              <div className="feature-item"><div className="feat-icon">🛡️</div><div><h4>Equipe Elite</h4><p>Profissionais altamente certificados.</p></div></div>
            </div>
          </div>
          <div className="about-image-card"><div className="image-box"><div className="image-overlay-gradient" /></div></div>
        </div>
      </section>
      <section id="servicos" className="home-info-section">
        <span className="section-subtitle">SERVIÇOS</span>
        <h2>TREINE COM <span>PROPÓSITO</span></h2>
        <div className="home-card-grid">
          <article><h3>Musculação</h3><p>Estrutura completa para evolução de força, resistência e composição corporal.</p></article>
          <article><h3>Treino personalizado</h3><p>Orientação para transformar objetivos individuais em uma rotina possível.</p></article>
          <article><h3>Acompanhamento</h3><p>Profissionais preparados para acompanhar sua jornada com segurança.</p></article>
        </div>
      </section>
      <section id="planos" className="home-info-section home-info-section-alt">
        <span className="section-subtitle">PLANOS</span>
        <h2>ESCOLHA SEU <span>RITMO</span></h2>
        <div className="home-card-grid">
          <article><h3>Plano mensal</h3><p>Flexibilidade para começar sem compromisso de longo prazo.</p><strong>Consulte a equipe</strong></article>
          <article><h3>Plano trimestral</h3><p>Mais consistência para acompanhar sua evolução ao longo dos meses.</p><strong>Consulte a equipe</strong></article>
          <article><h3>Plano personalizado</h3><p>Uma proposta alinhada aos seus objetivos e à sua rotina.</p><strong>Consulte a equipe</strong></article>
        </div>
      </section>
      <section id="contato" className="home-info-section home-contact-section">
        <span className="section-subtitle">CONTATO</span>
        <h2>PRONTO PARA <span>COMEÇAR?</span></h2>
        <p>Fale com a equipe Sparta para conhecer a estrutura, os horários e o plano mais adequado para você.</p>
        <button className="btn btn-primary" type="button" onClick={() => onNavigate('login')}><span>ENTRAR NA ÁREA DO ALUNO</span><div className="btn-glow" /></button>
      </section>
    </div>
  )
}
