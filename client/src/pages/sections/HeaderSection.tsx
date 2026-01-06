export const HeaderSection = (): JSX.Element => {
  const navItems = [
    { label: "Services" },
    { label: "Designs" },
    { label: "About us" },
    { label: "Contact Us" },
  ];

  return (
    <header className="flex z-[5] w-full items-center justify-between px-6 md:px-[52px] py-[19px] bg-[#2e2e2e]">
      <div className="w-fit [font-family:'Poppins',Helvetica] font-normal text-[#e7efec] text-2xl md:text-[31.8px] tracking-[-2.23px] leading-[normal]">
        GreedyWings
      </div>

      <nav className="hidden md:inline-flex items-center gap-8 lg:gap-16 flex-[0_0_auto]">
        {navItems.map((item, index) => (
          <button
            key={index}
            className="w-fit [font-family:'Poppins',Helvetica] font-normal text-[#e7efec] text-[22px] tracking-[-1.54px] leading-[normal] cursor-pointer hover:opacity-80 transition-opacity"
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
};
