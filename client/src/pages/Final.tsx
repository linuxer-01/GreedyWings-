import { FooterSection } from "./sections/FooterSection";
import { HeaderSection } from "./sections/HeaderSection";
import { ServicesOverviewSection } from "./sections/ServicesOverviewSection";
import { TrustUsInfoSection } from "./sections/TrustUsInfoSection";

export const Final = (): JSX.Element => {
  return (
    <div className="w-full min-w-[1440px] flex flex-col">
      <HeaderSection />
      <TrustUsInfoSection />
      <ServicesOverviewSection />
      <FooterSection />
    </div>
  );
};
