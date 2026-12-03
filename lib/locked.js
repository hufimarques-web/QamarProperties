// Lista VIP (aberta: pede só os contactos) e páginas de acesso reservado: aparecem no menu com um cadeado ("Reservado") e pedem
// palavra-passe (middleware.js + lib/acesso.js; a palavra-passe é ACESSO_PASSWORD na Vercel).
export const LOCKED = {
  "/lista-vip": { label: "Lista VIP", locked: false },
  "/ultimos-vendidos": { label: "Últimos vendidos", locked: true },
};
export const LOCKED_LINKS = Object.entries(LOCKED).map(([href, v]) => ({ href, ...v }));
