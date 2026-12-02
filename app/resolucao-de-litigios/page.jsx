import { Navbar14 } from "@/components/shared/Navbar14";
import { LegalPage } from "@/components/legal/LegalPage";
import { LITIGIOS, LEGAL_UPDATED } from "@/lib/legal";

export const metadata = {
  title: LITIGIOS.title,
  description: LITIGIOS.intro,
  alternates: { canonical: "/resolucao-de-litigios" },
};

export default function Page() {
  return (
    <div>
      <Navbar14 />
      <LegalPage title={LITIGIOS.title} updated={LEGAL_UPDATED} intro={LITIGIOS.intro} sections={LITIGIOS.sections} />
    </div>
  );
}
