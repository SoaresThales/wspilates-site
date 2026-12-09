import { IconeWhatsapp } from './Icons';

export default function Hero({ conteudo, whatsapp }) {
  return (
    <section id="inicio" className="hero">
      <div className="hero-conteudo">
        {conteudo.chamada && <p className="hero-chamada">{conteudo.chamada}</p>}
        <h1>{conteudo.titulo}</h1>
        <p className="hero-subtitulo">{conteudo.subtitulo}</p>

        <div className="hero-acoes">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
            <IconeWhatsapp />
            {conteudo.botaoTexto || 'Agendar Agora'}
          </a>
          <a href="#studio" className="btn btn-secundario">
            {conteudo.botaoSecundario || 'Conhecer o studio'}
          </a>
        </div>
      </div>
    </section>
  );
}
