export default function Navbar({ logo, empresa, whatsapp }) {
  return (
    <header className="navbar">
      <a href="#inicio" className="marca" aria-label={`${empresa} - início`}>
        <img src={logo} alt="" width="44" height="44" />
        <span>{empresa}</span>
      </a>

      <nav className="nav-links" aria-label="Navegação principal">
        <a href="#studio">O Studio</a>
        <a href="#contato">Localização</a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="nav-cta">
          Agendar
        </a>
      </nav>
    </header>
  );
}
