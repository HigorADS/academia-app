import './style.css'

function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer__conteudo">
        <div className="footer__marca">
          <p className="footer__overline">SPARTA FITNESS</p>
          <h2 className="footer__logo">SPARTA<span>.</span></h2>
          <p className="footer__texto">Supere seus limites e alcance sua melhor versão.</p>
        </div>

        <div className="footer__navegacao">
          <p className="footer__label">NAVEGAÇÃO</p>
          <nav className="footer__links" aria-label="Links do rodapé">
            <button type="button" onClick={() => onNavigate('home')}>Início</button>
            <button type="button" onClick={() => onNavigate('modalidades')}>Serviços</button>
            <button type="button" onClick={() => onNavigate('planos')}>Planos</button>
            <button type="button" onClick={() => onNavigate('contato')}>Contato</button>
            <button type="button" onClick={() => onNavigate('login')}>Entrar</button>
          </nav>
        </div>
      </div>

      <div className="footer__base">
        <span>© 2026 Sparta Fitness</span>
        <span>Feito por Uninassau ADS · Para fins educacionais.</span>
      </div>
    </footer>
  )
}

export default Footer
