import { Navbar14 } from "@/components/shared/Navbar14";
import { VipPage } from "@/components/mono/pages/VipPage";

// Aberta: serve para recolher os contactos de quem quer entrar na lista VIP.
export const metadata = {
  title: "Lista VIP: casas em Aveiro antes dos portais",
  description: "Entre na lista VIP da Qamar Properties e receba as casas na Região de Aveiro antes de chegarem aos portais, com o dossier completo.",
};

export default function Page() {
  return (
    <div>
      <Navbar14 />
      <VipPage />
    </div>
  );
}
