// Builds the WhatsApp link with the opening message pre-filled.
export function linkWhatsapp(telefone, mensagem) {
  const base = `https://wa.me/${telefone}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}
