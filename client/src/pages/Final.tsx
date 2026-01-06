import { FooterSection } from "./sections/FooterSection";
import { HeaderSection } from "./sections/HeaderSection";
import { ServicesOverviewSection } from "./sections/ServicesOverviewSection";
import { TrustUsInfoSection } from "./sections/TrustUsInfoSection";

export const Final = (): JSX.Element => {
  return (
    <div className="w-full flex flex-col overflow-x-hidden">
      <HeaderSection />
      <TrustUsInfoSection />
      <ServicesOverviewSection />
      <FooterSection />
    </div>
  );
};
