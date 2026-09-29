import './CatalogNavbar.css'

function CatalogNavbar({ isLightMode, onNavigate, onToggleTheme }) {
  return (
    <header className="catalog-navbar">
      <button className="catalog-navbar__logo" type="button" onClick={() => onNavigate('home')}>
        SPARTA<span>.</span>
      </button>

      <nav className="catalog-navbar__links" aria-label="Navegação principal">
        <button type="button" onClick={() => onNavigate('home')}>Início</button>
        <button type="button" onClick={() => onNavigate('home')}>Sobre</button>
        <button type="button" onClick={() => onNavigate('modalidades')}>Serviços</button>
        <button type="button" onClick={() => onNavigate('planos')}>Planos</button>
        <button type="button" onClick={() => onNavigate('contato')}>Contato</button>
        <button type="button" onClick={() => onNavigate('login')}>Entrar</button>
      </nav>

      <button className="catalog-navbar__theme" type="button" onClick={onToggleTheme} aria-label="Alternar tema">
        {isLightMode ? '🌙' : '☀️'}
      </button>
    </header>
  )
}

export default CatalogNavbar
