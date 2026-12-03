import { Navbar14 } from "@/components/shared/Navbar14";
import { SoldPage } from "@/components/mono/pages/SoldPage";
import { LockedPage } from "@/components/mono/pages/LockedPage";
import { LOCKED } from "@/lib/locked";

// Acesso reservado (lib/locked.js): mostra o pedido de acesso; ?previa=1 mostra a página. Sem indexação.
export const metadata = {
  title: "Últimos vendidos",
  description: "Casas vendidas pela Qamar Properties na Região de Aveiro: valor pedido, valor de venda e prazo.",
  robots: { index: false, follow: false },
};

export default function Page({ searchParams }) {
  const locked = LOCKED["/ultimos-vendidos"].locked && searchParams?.previa !== "1";
  return (
    <div>
      <Navbar14 />
      {locked ? <LockedPage title="Últimos vendidos" text="As casas que vendemos, com o valor pedido, o valor de venda e o prazo. Reservado a clientes: peça-nos o acesso." /> : <SoldPage />}
    </div>
  );
}
