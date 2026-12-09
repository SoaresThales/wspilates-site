import Navbar from './Navbar';
import Hero from './Hero';
import Diferenciais from './Diferenciais';
import About from './About';
import Cta from './Cta';
import Location from './Location';
import Footer from './Footer';
import AIWhatsAppWidget from './AIWhatsAppWidget';
import { linkWhatsapp } from './whatsapp';
import dados from './data.json';

function App() {
  const site = dados.pilates;
  const whatsapp = linkWhatsapp(site.telefone, site.whatsappMensagem);

  const variaveisCSS = {
    '--fundo': site.tema.fundo,
    '--primaria': site.tema.primaria,
    '--texto': site.tema.texto,
    '--bg-image': `url(${site.hero.fotoFundo})`,
  };

  return (
    <div style={variaveisCSS}>
      <a href="#conteudo" className="pular-conteudo">Pular para o conteúdo</a>
      <Navbar logo={site.logoUrl} empresa={site.empresa} whatsapp={whatsapp} />
      <main id="conteudo">
        <Hero conteudo={site.hero} whatsapp={whatsapp} />
        <Diferenciais itens={site.diferenciais} />
        <About dados={site.sobre} empresa={site.empresa} />
        <Cta dados={site.cta} whatsapp={whatsapp} />
        <Location dados={site.localizacao} empresa={site.empresa} />
      </main>
      <Footer dados={site.rodape} logo={site.logoUrl} empresa={site.empresa} />
      <AIWhatsAppWidget whatsapp={whatsapp} />
    </div>
  );
}

export default App;
