import { Navbar14 } from "@/components/shared/Navbar14";
import { VipPage } from "@/components/mono/pages/VipPage";
import { LockedPage } from "@/components/mono/pages/LockedPage";
import { LOCKED } from "@/lib/locked";

// Bloqueada por agora (lib/locked.js): mostra "Em breve"; ?previa=1 mostra a página. Sem indexação.
export const metadata = {
  title: "Lista VIP: casas em Aveiro antes dos portais",
  description: "Entre na lista VIP da Qamar Properties e receba as casas na Região de Aveiro antes de chegarem aos portais, com o dossier completo.",
  robots: { index: false, follow: false },
};

export default function Page({ searchParams }) {
  const locked = LOCKED["/lista-vip"].locked && searchParams?.previa !== "1";
  return (
    <div>
      <Navbar14 />
      {locked ? <LockedPage title="Lista VIP" text="Em breve vai poder receber as casas da Qamar antes de chegarem aos portais." /> : <VipPage />}
    </div>
  );
}
