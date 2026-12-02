import { Navbar14 } from "@/components/shared/Navbar14";
import { LegalPage } from "@/components/legal/LegalPage";
import { COOKIES, LEGAL_UPDATED } from "@/lib/legal";

export const metadata = {
  title: COOKIES.title,
  description: COOKIES.intro,
  alternates: { canonical: "/politica-de-cookies" },
};

export default function Page() {
  return (
    <div>
      <Navbar14 />
      <LegalPage title={COOKIES.title} updated={LEGAL_UPDATED} intro={COOKIES.intro} sections={COOKIES.sections} showCookieButton />
    </div>
  );
}
