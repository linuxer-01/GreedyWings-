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
    <section className="flex z-[2] w-full relative flex-col items-center gap-[30px] px-0 py-[124px] bg-[#2e2e2e]">
      <header className="flex flex-col h-[162px] items-start gap-1 px-[142px] py-0 relative self-stretch w-full">
        <h2 className="relative self-stretch mt-[-1.00px] [background:radial-gradient(50%_50%_at_5%_50%,rgba(245,198,45,1)_0%,rgba(161,108,36,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Poppins',Helvetica] font-medium text-transparent text-[80px] tracking-[-4.00px] leading-[normal]">
          Services
        </h2>

        <p className="relative flex-1 self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#b1b2b2] text-[25px] tracking-[-1.75px] leading-[normal]">
          We transform curiosity into clicks, engagement into loyalty, and ideas
          into real growth.
        </p>
      </header>

      {services.map((service, index) => (
        <article
          key={service.id}
          className={`flex items-start ${
            service.imagePosition === "left"
              ? "gap-[90px] px-[46px]"
              : service.id === 2
                ? "justify-end gap-[39px] px-[82px]"
                : "justify-center gap-[78px] px-[154px]"
          } py-0 relative self-stretch w-full flex-[0_0_auto]`}
        >
          {service.imagePosition === "left" && (
            <div className="relative w-[639px] h-[557px]">
              <img
                className="absolute top-0 left-[110px] w-[491px] h-[412px] object-cover"
                alt={service.title}
                src={service.image}
              />
            </div>
          )}

          <div
            className={`flex flex-col ${
              service.imagePosition === "left"
                ? "items-start gap-[35px] px-0 py-[67px] relative flex-1 grow"
                : service.id === 2
                  ? "h-[297px] items-end justify-between pl-[82px] pr-0 py-0 relative flex-1 grow"
                  : "items-end gap-[31px] pl-[82px] pr-0 py-0 relative flex-1 grow"
            }`}
          >
            <div
              className={`flex flex-col w-[${
                service.imagePosition === "left" ? "378px" : "420px"
              }] ${
                service.imagePosition === "left" ? "items-start" : "items-end"
              } relative flex-[0_0_auto]`}
            >
              <h3
                className={`relative self-stretch mt-[-1.00px] ${service.titleGradient} [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Poppins',Helvetica] font-medium text-transparent text-[65px] ${
                  service.textAlign === "right" ? "text-right" : ""
                } tracking-[-${
                  service.imagePosition === "left" ? "6.50px" : "4.55px"
                }] leading-[normal]`}
              >
                {service.title}
              </h3>

              <p className="relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#bfc0c0] text-[31.3px] tracking-[-2.19px] leading-[normal]">
                {service.subtitle}
              </p>
            </div>

            {service.id === 2 && (
              <p className="relative w-[635px] ml-[-27.00px] [font-family:'Poppins',Helvetica] font-normal text-[#9a9b9b] text-xl text-right tracking-[0] leading-[normal]">
                {service.description}
              </p>
            )}

            {service.id !== 2 && (
              <p
                className={`relative self-stretch [font-family:'Poppins',Helvetica] font-normal ${
                  service.id === 1
                    ? "text-[#c6c7c7]"
                    : service.id === 3
                      ? "text-[#969696]"
                      : "text-[#375559]"
                } text-xl ${
                  service.textAlign === "right" ? "text-right" : ""
                } tracking-[${service.id === 1 ? "0" : "-1.40px"}] leading-[normal]`}
              >
                {service.description}
              </p>
            )}

            {service.link && (
              <a
                href="#"
                className="relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#dd9b1e] text-xl text-right tracking-[0] leading-[normal] underline"
              >
                {service.link}
              </a>
            )}
          </div>

          {service.imagePosition === "right" && (
            <div
              className={`relative ${
                service.id === 2
                  ? "w-[547px] h-[529.17px]"
                  : "w-[486px] h-[479.64px]"
              }`}
            >
              {service.id === 4 ? (
                <div className="w-full h-full bg-[url(/figmaAssets/rectangle-6-1.png)] bg-[100%_100%]" />
              ) : (
                <img
                  className="absolute top-0 left-[70px] w-[382px] h-[377px] object-cover"
                  alt={service.title}
                  src={service.image}
                />
              )}
            </div>
          )}
        </article>
      ))}
    </section>
  );
};
