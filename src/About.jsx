import { useState } from 'react';

export default function About({ dados, empresa }) {
  const [fotoAtual, setFotoAtual] = useState(0);
  const carrossel = dados?.carrossel || [];
  const paragrafos = (dados?.texto || '').split(/\n\s*\n/).filter(Boolean);

  const proximaFoto = () =>
    setFotoAtual((atual) => (atual === carrossel.length - 1 ? 0 : atual + 1));

  const fotoAnterior = () =>
    setFotoAtual((atual) => (atual === 0 ? carrossel.length - 1 : atual - 1));

  // Arrow keys only change the photo while the gallery has focus.
  const lidarComTeclado = (evento) => {
    if (evento.key === 'ArrowRight') proximaFoto();
    if (evento.key === 'ArrowLeft') fotoAnterior();
  };

  return (
    <section id="studio" className="section">
      <h2>{dados.titulo}</h2>

      {carrossel.length > 0 && (
        <div
          className="galeria"
          role="group"
          aria-roledescription="carrossel"
          aria-label="Fotos do studio"
          tabIndex={0}
          onKeyDown={lidarComTeclado}
        >
          <div className="foto-destaque-container">
            <button
              type="button"
              className="btn-seta esquerda"
              onClick={fotoAnterior}
              aria-label="Foto anterior"
            >
              &#10094;
            </button>

            <img
              src={carrossel[fotoAtual]}
              alt={`Aula no ${empresa} - foto ${fotoAtual + 1} de ${carrossel.length}`}
              className="foto-destaque"
              loading="lazy"
              decoding="async"
            />

            <button
              type="button"
              className="btn-seta direita"
              onClick={proximaFoto}
              aria-label="Próxima foto"
            >
              &#10095;
            </button>
          </div>

          <div className="miniaturas-container">
            {carrossel.map((img, index) => (
              <button
                type="button"
                key={img}
                className={`miniatura ${index === fotoAtual ? 'ativa' : ''}`}
                onClick={() => setFotoAtual(index)}
                aria-label={`Ver foto ${index + 1}`}
                aria-current={index === fotoAtual ? 'true' : undefined}
              >
                <img src={img} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="texto-sobre">
        {paragrafos.map((paragrafo) => (
          <p key={paragrafo.slice(0, 40)}>{paragrafo}</p>
        ))}
      </div>
    </section>
  );
}
