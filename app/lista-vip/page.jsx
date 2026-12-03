import { Navbar14 } from "@/components/shared/Navbar14";
import { VipPage } from "@/components/mono/pages/VipPage";

// Oculta por agora: fora do menu e do sitemap, e sem indexação.
export const metadata = {
  title: "Lista VIP: casas em Aveiro antes dos portais",
  description: "Entre na lista VIP da Qamar Properties e receba as casas na Região de Aveiro antes de chegarem aos portais, com o dossier completo.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div>
      <Navbar14 />
      <VipPage />
    </div>
  );
}
