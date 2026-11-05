import { SITE } from '../config.js';

/** Monta o link do WhatsApp com mensagem pré-preenchida. */
export function whatsappUrl(message) {
  const base = `https://wa.me/${SITE.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
