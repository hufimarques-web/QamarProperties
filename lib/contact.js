import { SITE } from "./site";

// Contactos diretos e envio de pedidos para o WhatsApp da Qamar.
// Os formulários do site abrem o WhatsApp com a mensagem já escrita: o pedido chega
// logo ao telemóvel da equipa, sem servidor nem chaves.
// (Para guardar também por email/CRM, ligar aqui um serviço como o Resend ou o Formspree.)
export const WA_NUMBER = SITE.phone.replace(/\D/g, "");
export const waUrl = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

const nf = new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 0 });
export const fmtValue = (v) => (typeof v === "number" || /^\d+$/.test(String(v)) ? `${nf.format(Number(v))} €` : String(v));

// abre o WhatsApp com a mensagem (num separador novo no computador; na app no telemóvel)
export function sendWhatsApp(text) {
  const url = waUrl(text);
  const w = window.open(url, "_blank", "noopener");
  if (!w) window.location.href = url;
}
