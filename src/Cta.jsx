import { IconeWhatsapp } from './Icons';

export default function Cta({ dados, whatsapp }) {
  if (!dados) return null;

  return (
    <section className="cta" aria-labelledby="cta-titulo">
      <div className="cta-caixa">
        <h2 id="cta-titulo">{dados.titulo}</h2>
        <p>{dados.texto}</p>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
          <IconeWhatsapp />
          {dados.botaoTexto}
        </a>
      </div>
    </section>
  );
}
