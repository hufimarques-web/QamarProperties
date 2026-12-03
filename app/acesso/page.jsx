import { Navbar14 } from "@/components/shared/Navbar14";
import { PasswordPage } from "@/components/mono/pages/PasswordPage";
import { LOCKED } from "@/lib/locked";

export const metadata = {
  title: "Acesso reservado",
  robots: { index: false, follow: false },
};

export default function Page({ searchParams }) {
  const pagina = LOCKED[searchParams?.pagina]?.locked ? searchParams.pagina : "/ultimos-vendidos";
  return (
    <div>
      <Navbar14 />
      <PasswordPage pagina={pagina} title={LOCKED[pagina].label} erro={searchParams?.erro === "1"} />
    </div>
  );
}
