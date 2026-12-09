export default function Location({ dados, empresa }) {
  const busca = encodeURIComponent(`${empresa}, ${dados.endereco}`);
  const linkGoogleMaps = `https://www.google.com/maps/search/?api=1&query=${busca}`;
  const linkWaze = `https://waze.com/ul?q=${encodeURIComponent(dados.endereco)}&navigate=yes`;

  return (
    <section id="contato" className="section">
      <h2>{dados.titulo}</h2>
      <address className="endereco">{dados.endereco}</address>

      <div className="rotas">
        <a href={linkGoogleMaps} target="_blank" rel="noopener noreferrer" className="btn-rota">
          <img src="/maps.png" alt="" width="24" height="24" loading="lazy" />
          Abrir no Google Maps
        </a>
        <a href={linkWaze} target="_blank" rel="noopener noreferrer" className="btn-rota">
          <img src="/waze.png" alt="" width="24" height="24" loading="lazy" />
          Abrir no Waze
        </a>
      </div>

      <div className="map-wrapper">
        <iframe
          title={`Mapa com a localização do ${empresa}`}
          src={dados.mapaEmbed}
          className="mapa-iframe"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
