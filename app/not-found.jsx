import Link from "next/link";
import { Navbar14 } from "@/components/shared/Navbar14";

export const metadata = { title: "Página não encontrada", robots: { index: false } };

export default function NotFound() {
  return (
    <div>
      <Navbar14 />
      <main className="mono-root flex min-h-[100svh] items-center bg-white px-4 md:px-[5vw]">
        <div className="mx-auto w-full max-w-[1400px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">Erro 404</p>
          <h1 className="mt-5 max-w-3xl font-medium leading-[1] tracking-[-0.04em] text-[#0A0A0A]" style={{ fontSize: "clamp(44px, 6vw, 96px)" }}>
            Esta página não existe.
          </h1>
          <p className="mt-6 max-w-lg text-[18px] leading-relaxed text-neutral-600">
            O endereço pode ter mudado. Continue a partir de um destes caminhos.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="btn-lux btn-lux--solid-dark">Página inicial</Link>
            <Link href="/vender-casa" className="btn-lux btn-lux--ghost-dark">Vender casa</Link>
            <Link href="/comprar-casa" className="btn-lux btn-lux--ghost-dark">Comprar casa</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
