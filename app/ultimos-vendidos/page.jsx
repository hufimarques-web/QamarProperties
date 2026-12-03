import { Navbar14 } from "@/components/shared/Navbar14";
import { SoldPage } from "@/components/mono/pages/SoldPage";

// Reservada: protegida por palavra-passe no servidor (middleware.js + lib/acesso.js). Sem indexação.
export const metadata = {
  title: "Últimos vendidos",
  description: "Casas vendidas pela Qamar Properties na Região de Aveiro: valor pedido, valor de venda e prazo.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div>
      <Navbar14 />
      <SoldPage />
    </div>
  );
}
