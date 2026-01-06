import { motion } from "framer-motion";

export const TrustUsInfoSection = (): JSX.Element => {
  return (
    <section className="flex w-full relative flex-col items-center justify-center bg-[#1a1a1a] py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(238,176,44,0.08),transparent_60%)]" />
      
      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 max-w-7xl mx-auto px-6 md:px-12 z-10">
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start gap-6 lg:gap-8 flex-1"
        >
          <h2 className="w-full bg-[linear-gradient(90deg,#f5c62d_0%,#a16c24_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [font-family:'Poppins',Helvetica] font-medium text-transparent text-4xl md:text-6xl lg:text-7xl tracking-tight leading-tight">
            Why trust us?
          </h2>

          <p className="[font-family:'Poppins',Helvetica] font-normal text-[#b1b2b2] text-xl md:text-2xl lg:text-[25px] tracking-tight leading-relaxed max-w-2xl opacity-90">
            For people who value function over fluff. We build websites that work. No
            fluff. No crazy prices. Just clean, effective sites that bring your brand to life.
          </p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex gap-4 mt-4"
          >
            <div className="px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white/60 text-sm">
              Function over fluff
            </div>
            <div className="px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white/60 text-sm">
              Fair pricing
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative flex-shrink-0"
        >
          <div className="absolute inset-0 bg-[#f5c62d]/10 blur-[80px] rounded-full" />
          <motion.img
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-[300px] md:w-[400px] lg:w-[480px] h-auto object-contain relative z-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            alt="Why Choose Us"
            src="/figmaAssets/rectangle-30.png"
          />
        </motion.div>
      </div>
    </section>
  );
};
