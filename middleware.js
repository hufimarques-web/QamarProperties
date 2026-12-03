import { NextResponse } from "next/server";
import { PROTECTED, COOKIE, tokenFor } from "./lib/acesso";

// Páginas reservadas: sem o cookie certo, mostra o ecrã da palavra-passe (/acesso).
export async function middleware(req) {
  const { pathname } = req.nextUrl;
  if (!PROTECTED.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return NextResponse.next();
  const password = process.env.ACESSO_PASSWORD;
  const cookie = req.cookies.get(COOKIE)?.value;
  if (password && cookie && cookie === (await tokenFor(password))) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = "/acesso";
  url.search = `?pagina=${encodeURIComponent(pathname)}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/lista-vip/:path*", "/ultimos-vendidos/:path*"] };
