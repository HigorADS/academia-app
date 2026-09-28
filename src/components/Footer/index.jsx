import "./style.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__conteudo">
        <div>
          <h2 className="footer__logo">Academia</h2>

          <p className="footer__texto">
            Supere seus limites e alcance sua melhor versão.
          </p>
        </div>

        <nav className="footer__links" aria-label="Links do rodapé">
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre</a>
          <a href="#servicos">Serviços</a>
          <a href="#planos">Planos</a>
          <a href="#contato">Contato</a>
        </nav>
      </div>

      <div className="footer__copyright">
        © 2026 Sparta Fitness. Todos os direitos reservados.
      </div>
      <p className="footer__educacional">
        Feito por Uninassau ADS · Para fins educacionais.
      </p>
    </footer>
  );
}

export default Footer;
