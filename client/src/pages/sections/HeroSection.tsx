import { motion } from "framer-motion";

const FloatingPill = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    initial={{ y: 0 }}
    animate={{ y: [0, -10, 0] }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
      delay
    }}
    className={`absolute px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white/80 text-sm md:text-base whitespace-nowrap ${className}`}
  >
    {children}
  </motion.div>
);

export const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[80vh] flex flex-col items-center justify-center bg-[#1a1a1a] overflow-hidden py-20">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(238,176,44,0.1),transparent_70%)]" />

      {/* Floating Pills */}
      <div className="absolute inset-0 max-w-7xl mx-auto pointer-events-none">
        <FloatingPill className="top-[10%] left-[5%] -rotate-6" delay={0}>
          Search Engine Optimisation
        </FloatingPill>
        <FloatingPill className="top-[5%] right-[20%] rotate-3" delay={1}>
          Website Development
        </FloatingPill>
        <FloatingPill className="top-[40%] left-[2%] rotate-2" delay={0.5}>
          Video Editing
        </FloatingPill>
        <FloatingPill className="top-[60%] right-[5%] -rotate-2" delay={1.5}>
          Product Design
        </FloatingPill>
        <FloatingPill className="bottom-[15%] left-[25%] rotate-1" delay={2}>
          Poster Design
        </FloatingPill>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[#b1b2b2] text-xl md:text-3xl font-light mb-4"
        >
          Digital marketing Agency
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-6xl md:text-9xl font-bold tracking-tight mb-8"
        >
          <span className="bg-[linear-gradient(180deg,#f5c62d_0%,#a16c24_100%)] bg-clip-text text-transparent">
            GreedyWings
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-white/90 text-xl md:text-3xl font-medium tracking-wide"
        >
          Looks good. Works better. Priced right.
        </motion.p>
      </div>
    </section>
  );
};
