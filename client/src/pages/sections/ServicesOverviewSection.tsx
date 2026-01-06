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
    <section className="flex z-[2] w-full relative flex-col items-center gap-8 md:gap-16 lg:gap-[30px] px-4 md:px-8 lg:px-0 py-16 md:py-24 lg:py-[124px] bg-[#2e2e2e] overflow-hidden">
      <header className="flex flex-col items-start gap-4 px-4 md:px-12 lg:px-[142px] py-0 relative self-stretch w-full max-w-7xl mx-auto">
        <h2 className="relative self-stretch [background:radial-gradient(50%_50%_at_5%_50%,rgba(245,198,45,1)_0%,rgba(161,108,36,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [font-family:'Poppins',Helvetica] font-medium text-transparent text-4xl md:text-6xl lg:text-[80px] tracking-tight lg:tracking-[-4.00px] leading-tight">
          Services
        </h2>

        <p className="relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#b1b2b2] text-lg md:text-xl lg:text-[25px] tracking-tight lg:tracking-[-1.75px] leading-relaxed">
          We transform curiosity into clicks, engagement into loyalty, and ideas
          into real growth.
        </p>
      </header>

      <div className="flex flex-col gap-16 md:gap-24 lg:gap-[30px] w-full max-w-7xl mx-auto">
        {services.map((service, index) => (
          <article
            key={service.id}
            className={`flex flex-col ${
              service.imagePosition === "left" ? "lg:flex-row" : "lg:flex-row-reverse"
            } items-center lg:items-start gap-8 md:gap-12 lg:gap-[90px] px-4 md:px-12 lg:px-[46px] py-0 relative self-stretch w-full`}
          >
            <div className="relative w-full lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-[491px] aspect-[491/412]">
                <img
                  className="w-full h-full object-contain"
                  alt={service.title}
                  src={service.image}
                />
              </div>
            </div>

            <div
              className={`flex flex-col w-full lg:w-1/2 ${
                service.imagePosition === "left" ? "lg:items-start" : "lg:items-end"
              } gap-6 lg:gap-[35px] py-4 lg:py-[67px] relative`}
            >
              <div
                className={`flex flex-col w-full ${
                  service.imagePosition === "left" ? "items-start" : "items-center lg:items-end"
                } relative`}
              >
                <h3
                  className={`relative self-stretch ${service.titleGradient} [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [font-family:'Poppins',Helvetica] font-medium text-transparent text-3xl md:text-5xl lg:text-[65px] ${
                    service.textAlign === "right" ? "text-center lg:text-right" : "text-left"
                  } tracking-tight lg:tracking-[-6.50px] leading-tight`}
                >
                  {service.title}
                </h3>

                <p className={`relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#bfc0c0] text-xl md:text-2xl lg:text-[31.3px] ${
                  service.textAlign === "right" ? "text-center lg:text-right" : "text-left"
                } tracking-tight lg:tracking-[-2.19px] leading-tight mt-2`}>
                  {service.subtitle}
                </p>
              </div>

              <p
                className={`relative self-stretch [font-family:'Poppins',Helvetica] font-normal ${
                  service.id === 1
                    ? "text-[#c6c7c7]"
                    : service.id === 3
                      ? "text-[#969696]"
                      : service.id === 2 
                        ? "text-[#9a9b9b]"
                        : "text-[#375559]"
                } text-base md:text-lg lg:text-xl ${
                  service.textAlign === "right" ? "text-center lg:text-right" : "text-left"
                } leading-relaxed`}
              >
                {service.description}
              </p>

              {service.link && (
                <a
                  href="#"
                  className={`relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#dd9b1e] text-base md:text-lg lg:text-xl ${
                    service.textAlign === "right" ? "text-center lg:text-right" : "text-left"
                  } tracking-[0] leading-[normal] underline hover:text-[#f5c62d] transition-colors`}
                >
                  {service.link}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
