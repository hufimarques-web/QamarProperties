// Páginas que já existem mas ainda estão bloqueadas: aparecem no menu com um cadeado
// e, abertas pelo endereço, mostram "Em breve". Para desbloquear, mudar para false.
// Pré-visualização para a equipa: acrescentar ?previa=1 ao endereço.
export const LOCKED = {
  "/lista-vip": { label: "Lista VIP", locked: true },
  "/ultimos-vendidos": { label: "Últimos vendidos", locked: true },
};
export const LOCKED_LINKS = Object.entries(LOCKED).map(([href, v]) => ({ href, ...v }));
