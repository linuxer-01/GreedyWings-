export const TrustUsInfoSection = (): JSX.Element => {
  return (
    <section className="flex w-full relative flex-col items-center justify-center gap-2.5 bg-[linear-gradient(174deg,rgba(47,47,47,1)_0%,rgba(105,120,122,0.6)_100%)] py-20">
      <div className="flex items-center justify-center gap-8 max-w-7xl mx-auto px-8">
        <div className="flex flex-col items-start gap-5 flex-1">
          <h2 className="w-full bg-[linear-gradient(90deg,rgba(234,200,65,1)_0%,rgba(132,113,37,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Poppins',Helvetica] font-medium text-transparent text-6xl tracking-[-4.20px] leading-[86.0px]">
            Why trust us?
          </h2>

          <p className="[font-family:'Poppins',Helvetica] font-normal text-[#c9c7c7] text-[25px] tracking-[-0.75px] leading-[normal]">
            For people who value function over fluff. Make good websites. No
            fluff. No crazy prices. Just clean,effective sites
          </p>
        </div>

        <div className="flex-shrink-0">
          <img
            className="w-[400px] h-[417px] object-contain"
            alt="Rectangle"
            src="/figmaAssets/rectangle-30.png"
          />
        </div>
      </div>
    </section>
  );
};
