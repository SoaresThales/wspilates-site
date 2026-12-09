export default function Footer({ dados, logo, empresa }) {
  if (!dados) return null;
  const ano = new Date().getFullYear();

  return (
    <footer className="footer-premium">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="marca">
            <img src={logo} alt="" width="44" height="44" loading="lazy" />
            <span>{empresa}</span>
          </div>
          <p>{dados.descricao}</p>
        </div>

        <nav className="footer-links" aria-label="Navegação do rodapé">
          <h3>Navegação</h3>
          <a href="#inicio">Início</a>
          <a href="#studio">O Studio</a>
          <a href="#contato">Localização</a>
        </nav>

        <div className="footer-social">
          <h3>Conecte-se</h3>
          {dados.redesSociais.map((rede) => (
            <a key={rede.nome} href={rede.url} target="_blank" rel="noopener noreferrer">
              {rede.nome}
            </a>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {ano} {dados.direitos}</p>
        <p className="agencia-assinatura">
          Desenvolvido por <strong>Thales Soares</strong>
        </p>
      </div>
    </footer>
  );
}
