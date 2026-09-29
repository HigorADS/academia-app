import './style.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__conteudo">
        <div className="footer__marca">
          <p className="footer__overline">SPARTA FITNESS</p>
          <h2 className="footer__logo">SPARTA<span>.</span></h2>
          <p className="footer__texto">Supere seus limites e alcance sua melhor versão.</p>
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
