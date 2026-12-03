// Acesso às páginas reservadas (Lista VIP, Últimos vendidos).
// A palavra-passe vem da variável de ambiente ACESSO_PASSWORD (definida na Vercel; nunca no código).
// Sem ela definida, ninguém entra. O cookie guarda só um resumo (SHA-256) da palavra-passe.
export const PROTECTED = ["/lista-vip", "/ultimos-vendidos"];
export const COOKIE = "qamar_acesso";

export async function tokenFor(password) {
  const data = new TextEncoder().encode(`qamar:${password}`);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}
