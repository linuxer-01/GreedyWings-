import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

const navigationData = {
  pages: [
    { label: "Hero Section", href: "#hero" },
    { label: "Why Choose Us", href: "#why-choose-us" },
    { label: "Services", href: "#services" },
  ],
  aboutUs: [
    { label: "Products", href: "#products" },
    { label: "Services", href: "#services" },
    { label: "Contact Us", href: "#contact" },
    { label: "Works", href: "#works" },
  ],
};

const socialLinks = [
  { icon: FacebookIcon, href: "#", label: "Facebook" },
  { icon: TwitterIcon, href: "#", label: "Twitter" },
  { icon: InstagramIcon, href: "#", label: "Instagram" },
  { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="flex flex-col items-start gap-12 md:gap-[73px] px-0 py-[19px] bg-[#2e2e2e] w-full relative">
      <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-[219px] pt-12 md:pt-[84px] pb-0 px-6 md:px-[67px] w-full">
        <div className="flex flex-col max-w-[589px] items-start gap-[37px]">
          <h2 className="mt-[-1.00px] [font-family:'Poppins',Helvetica] font-normal text-white text-3xl md:text-[44.8px] tracking-[-3.14px] leading-[normal]">
            GreedyWings
          </h2>

          <p className="[font-family:'Poppins',Helvetica] font-light text-[#e7efec] text-base md:text-lg tracking-[-1.26px] leading-[normal]">
            We design websites that don&apos;t just look good — they perform.
            From strategy to screens, we turn your brand into a high-converting
            digital experience
          </p>
        </div>

        <nav className="flex flex-wrap items-start gap-12 md:gap-[72px]">
          <div className="inline-flex flex-col items-start gap-[9px]">
            <h3 className="mt-[-1.00px] [font-family:'Poppins',Helvetica] font-light text-white text-[25px] text-center tracking-[-1.75px] leading-[normal]">
              Pages
            </h3>

            <ul className="flex flex-col items-start justify-center gap-2.5 p-2.5">
              {navigationData.pages.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="mt-[-1.00px] [font-family:'Poppins',Helvetica] font-light text-white text-lg tracking-[-1.26px] leading-[normal] hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="inline-flex flex-col items-start gap-[9px]">
            <h3 className="mt-[-1.00px] [font-family:'Poppins',Helvetica] font-light text-white text-[25px] text-center tracking-[-1.75px] leading-[normal]">
              About Us
            </h3>

            <ul className="flex flex-col items-start justify-center gap-2.5 p-2.5">
              {navigationData.aboutUs.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className={`${index === 0 ? "mt-[-1.00px]" : ""} [font-family:'Poppins',Helvetica] font-light text-white text-lg tracking-[-1.26px] leading-[normal] hover:underline`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      <div className="flex items-center gap-4 px-[67px] w-full">
        {socialLinks.map((social, index) => {
          const Icon = social.icon;
          return (
            <a
              key={index}
              href={social.href}
              aria-label={social.label}
              className="text-white hover:text-[#e7efec] transition-colors"
            >
              <Icon className="w-6 h-6" />
            </a>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-6 md:gap-[23px] w-full px-6">
        <Separator className="w-full max-w-[1259px] h-[1px] md:h-[5px] bg-white/20" />

        <p className="[font-family:'Poppins',Helvetica] font-light text-white text-lg text-center tracking-[-1.26px] leading-[normal]">
          2025 GreedyWings All rights reserved.
        </p>
      </div>
    </footer>
  );
};
