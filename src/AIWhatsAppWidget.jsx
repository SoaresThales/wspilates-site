import { IconeWhatsapp } from './Icons';

export default function AIWhatsAppWidget({ whatsapp }) {
  return (
    <a
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="whats-flutuante"
      aria-label="Agende sua aula experimental pelo WhatsApp"
    >
      <span className="whats-balao">Agende sua aula experimental</span>
      <span className="whats-botao">
        <IconeWhatsapp tamanho={32} />
      </span>
    </a>
  );
}
