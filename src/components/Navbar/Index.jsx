import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar__logo" href="#inicio">
        Academia
      </a>

      <nav className="navbar__menu" aria-label="Navegação principal">
        <a href="#inicio">Início</a>
        <a href="#sobre">Sobre</a>
        <a href="#servicos">Serviços</a>
        <a href="#planos">Planos</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  );
}

export default Navbar;
