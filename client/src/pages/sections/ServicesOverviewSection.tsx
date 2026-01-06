export const ServicesOverviewSection = (): JSX.Element => {
  const services = [
    {
      id: 1,
      title: "SEO",
      subtitle: "Search Engine Optimisation",
      description:
        "Designed to help startups and local brands get noticed online.",
      image: "/figmaAssets/rectangle-8.png",
      imagePosition: "left",
      link: null,
      titleGradient:
        "bg-[linear-gradient(90deg,rgba(238,176,44,1)_0%,rgba(136,101,25,1)_100%)]",
      textAlign: "left",
    },
    {
      id: 2,
      title: "Website",
      subtitle: "Web design and development",
      description: "Website that help you get found, clicked and loved.",
      image: "/figmaAssets/rectangle-6.png",
      imagePosition: "right",
      link: "Explore our templates.",
      titleGradient:
        "bg-[linear-gradient(278deg,rgba(238,176,44,1)_0%,rgba(136,101,25,1)_100%)]",
      textAlign: "right",
    },
    {
      id: 3,
      title: "Video Editing",
      subtitle: "Search Engine Optimisation",
      description:
        "We help your brand climb search rankings and attract the right audience organically.",
      image: "/figmaAssets/rectangle-8-1.png",
      imagePosition: "left",
      link: null,
      titleGradient:
        "bg-[linear-gradient(90deg,rgba(238,176,44,1)_0%,rgba(136,101,25,1)_100%)]",
      textAlign: "left",
    },
    {
      id: 4,
      title: "Poster Design",
      subtitle: "Web design and development",
      description:
        "We build clean, modern websites engineered to convert. Fast, responsive, and designed to bring your brand to life.",
      image: "/figmaAssets/rectangle-6-1.png",
      imagePosition: "right",
      link: "Explore our templates.",
      titleGradient:
        "bg-[linear-gradient(270deg,rgba(238,176,44,1)_0%,rgba(136,101,25,1)_100%)]",
      textAlign: "right",
    },
  ];

  return (
    <section className="flex z-[2] w-full relative flex-col items-center gap-[30px] px-0 py-12 md:py-[124px] bg-[#2e2e2e]">
      <header className="flex flex-col items-start gap-1 px-6 md:px-[142px] py-0 relative self-stretch w-full">
        <h2 className="relative self-stretch mt-[-1.00px] [background:radial-gradient(50%_50%_at_5%_50%,rgba(245,198,45,1)_0%,rgba(161,108,36,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Poppins',Helvetica] font-medium text-transparent text-5xl md:text-[80px] tracking-[-2px] md:tracking-[-4.00px] leading-tight">
          Services
        </h2>

        <p className="relative flex-1 self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#b1b2b2] text-lg md:text-[25px] tracking-[-1.75px] leading-[normal]">
          We transform curiosity into clicks, engagement into loyalty, and ideas
          into real growth.
        </p>
      </header>

      {services.map((service, index) => (
        <article
          key={service.id}
          className={`flex flex-col ${
            service.imagePosition === "left" ? "md:flex-row" : "md:flex-row-reverse"
          } items-center md:items-start gap-8 md:gap-[90px] px-6 md:px-[46px] py-8 md:py-0 relative self-stretch w-full`}
        >
          <div className="relative w-full md:w-[639px] aspect-[639/557] md:h-[557px]">
            <img
              className="absolute top-0 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-[110px] w-[80%] md:w-[491px] h-auto object-cover"
              alt={service.title}
              src={service.image}
            />
          </div>

          <div
            className={`flex flex-col items-center md:items-start gap-[35px] px-0 md:py-[67px] relative w-full md:flex-1 text-center md:text-left`}
          >
            <div className="flex flex-col w-full md:w-[420px] items-center md:items-start relative">
              <h3
                className={`relative self-stretch mt-[-1.00px] ${service.titleGradient} [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Poppins',Helvetica] font-medium text-transparent text-4xl md:text-[65px] tracking-tight md:tracking-[-4.55px] leading-tight`}
              >
                {service.title}
              </h3>

              <p className="relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#bfc0c0] text-xl md:text-[31.3px] tracking-[-2.19px] leading-[normal]">
                {service.subtitle}
              </p>
            </div>

            <p className="relative w-full [font-family:'Poppins',Helvetica] font-normal text-[#9a9b9b] text-base md:text-xl tracking-[0] leading-[normal]">
              {service.description}
            </p>

            {service.link && (
              <a
                href="#"
                className="relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#dd9b1e] text-lg md:text-xl tracking-[0] leading-[normal] underline"
              >
                {service.link}
              </a>
            )}
          </div>
        </article>
      ))}
    </section>
  );
};
