import { Navbar14 } from "@/components/shared/Navbar14";
import { LegalPage } from "@/components/legal/LegalPage";
import { INFO_LEGAL, LEGAL_UPDATED } from "@/lib/legal";

export const metadata = {
  title: INFO_LEGAL.title,
  description: INFO_LEGAL.intro,
  alternates: { canonical: "/informacao-legal" },
};

export default function Page() {
  return (
    <div>
      <Navbar14 />
      <LegalPage title={INFO_LEGAL.title} updated={LEGAL_UPDATED} intro={INFO_LEGAL.intro} sections={INFO_LEGAL.sections} />
    </div>
  );
}
