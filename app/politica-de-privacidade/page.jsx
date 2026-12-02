import { Navbar14 } from "@/components/shared/Navbar14";
import { LegalPage } from "@/components/legal/LegalPage";
import { PRIVACIDADE, LEGAL_UPDATED } from "@/lib/legal";

export const metadata = {
  title: PRIVACIDADE.title,
  description: PRIVACIDADE.intro,
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function Page() {
  return (
    <div>
      <Navbar14 />
      <LegalPage title={PRIVACIDADE.title} updated={LEGAL_UPDATED} intro={PRIVACIDADE.intro} sections={PRIVACIDADE.sections} />
    </div>
  );
}
