import './style.css'

function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer__conteudo">
        <div>
          <h2 className="footer__logo">SPARTA</h2>
          <p className="footer__texto">Supere seus limites e alcance sua melhor versão.</p>
        </div>
        <nav className="footer__links" aria-label="Links do rodapé">
          <button type="button" onClick={() => onNavigate('home')}>Início</button>
          <button type="button" onClick={() => onNavigate('contato')}>Contato</button>
          <button type="button" onClick={() => onNavigate('login')}>Entrar</button>
        </nav>
      </div>
      <div className="footer__copyright">© 2026 Sparta Fitness. Todos os direitos reservados.</div>
      <p className="footer__educacional">Feito por Uninassau ADS · Para fins educacionais.</p>
    </footer>
  )
}

export default Footer
