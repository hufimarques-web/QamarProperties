import { Inter, Cormorant_Garamond } from "next/font/google";

// Fontes servidas pelo próprio site (next/font): sem pedidos ao Google no browser,
// sem salto de layout e com pré-carregamento. Só as duas famílias da marca.
export const sans = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
export const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});
