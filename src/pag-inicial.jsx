import React, { useState } from 'react';
import './estilizacao-pag-inicial.css';

export default function PagInicial() {
  const [isLightMode, setIsLightMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleTheme = () => setIsLightMode(!isLightMode);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className={isLightMode ? "home-container light-mode" : "home-container"}>
      <header className="header">
        <div className="logo">SPARTA<span>.</span></div>
        <button className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu} aria-label="Abrir Menu">
          <span></span><span></span><span></span>
        </button>
        <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <a href="#inicio" className="active" onClick={() => setIsMenuOpen(false)}>INÍCIO</a>
          <a href="#sobre" onClick={() => setIsMenuOpen(false)}>SOBRE</a>
          <a href="#servicos" onClick={() => setIsMenuOpen(false)}>SERVIÇOS</a>
          <a href="#planos" onClick={() => setIsMenuOpen(false)}>PLANOS</a>
          <a href="#contato" onClick={() => setIsMenuOpen(false)}>CONTATO</a>
        </nav>
        <div className="header-actions">
          <button onClick={toggleTheme} className="theme-btn" aria-label="Alternar Tema">
            {isLightMode ? '🌙' : '☀️'}
          </button>
        </div>
      </header>

      <section id="inicio" className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="pulse-dot"></span> VEM SER SPARTA
            </div>
            <h1>SEU CORPO.<br /><span>SUA MELHOR</span><br />VERSÃO.</h1>
            <p>Mais que uma academia. Um santuário de alta performance projetado para superar os seus limites e transformar seu estilo de vida.</p>
            <div className="hero-buttons">
              <button className="btn btn-primary">
                <span>COMEÇAR AGORA</span>
                <div className="btn-glow"></div>
              </button>
              <button className="btn btn-outline">
                <span>CONHEÇA A ACADEMIA</span>
              </button>
            </div>
            <div className="hero-stats-mini">
              <div className="mini-stat-item">
                <strong>+10</strong>
                <span>Anos de Elite</span>
              </div>
              <div className="mini-stat-divider"></div>
              <div className="mini-stat-item">
                <strong>100%</strong>
                <span>Foco em Resultados</span>
              </div>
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
              <div className="feature-item">
                <div className="feat-icon">⚡</div>
                <div>
                  <h4>Aparelhos Modernos</h4>
                  <p>Tecnologia biomecânica avançada.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feat-icon">🛡️</div>
                <div>
                  <h4>Equipe Elite</h4>
                  <p>Profissionais altamente certificados.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-image-card">
            <div className="image-box">
              <div className="image-overlay-gradient"></div>
              <div className="floating-badge-box">
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}