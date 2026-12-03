// Páginas de acesso reservado: aparecem no menu com um cadeado ("Reservado") e, abertas
// pelo endereço, mostram o pedido de acesso. Para abrir a toda a gente, mudar para false.
// Pré-visualização para a equipa: acrescentar ?previa=1 ao endereço.
export const LOCKED = {
  "/lista-vip": { label: "Lista VIP", locked: true },
  "/ultimos-vendidos": { label: "Últimos vendidos", locked: true },
};
export const LOCKED_LINKS = Object.entries(LOCKED).map(([href, v]) => ({ href, ...v }));
