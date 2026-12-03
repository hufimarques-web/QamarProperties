import { NextResponse } from "next/server";
import { PROTECTED, COOKIE, tokenFor } from "@/lib/acesso";

// Recebe a palavra-passe do formulário; se estiver certa, guarda o cookie (30 dias) e volta à página.
export async function POST(req) {
  const form = await req.formData();
  const pass = String(form.get("password") || "");
  const pagina = String(form.get("pagina") || "/");
  const destino = PROTECTED.includes(pagina) ? pagina : "/";
  const password = process.env.ACESSO_PASSWORD;
  if (!password || pass !== password) {
    return NextResponse.redirect(new URL(`/acesso?pagina=${encodeURIComponent(destino)}&erro=1`, req.url), 303);
  }
  const res = NextResponse.redirect(new URL(destino, req.url), 303);
  res.cookies.set(COOKIE, await tokenFor(password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
