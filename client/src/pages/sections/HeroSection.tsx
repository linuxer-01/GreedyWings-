import { motion } from "framer-motion";

export const HeroSection = () => {
  const floatingItems = [
    { text: "Search Engine Optimisation", radius: 250, duration: 15, delay: 0, direction: 1 },
    { text: "Website Development", radius: 320, duration: 20, delay: 4, direction: -1 },
    { text: "Video Editing", radius: 400, duration: 25, delay: 8, direction: 1 },
    { text: "Product Design", radius: 280, duration: 18, delay: 12, direction: -1 },
    { text: "Poster Design", radius: 350, duration: 22, delay: 16, direction: 1 },
  ];

  return (
    <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center bg-[#1a1a1a] overflow-hidden py-20">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(238,176,44,0.12),transparent_75%)]" />

      {/* Orbital Container */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {floatingItems.map((item, idx) => (
          <div key={idx} className="absolute flex items-center justify-center">
            {/* Orbital Path SVG with Trace Line */}
            <svg
              className="absolute pointer-events-none"
              width={item.radius * 2 + 100}
              height={item.radius * 2 + 100}
              viewBox={`0 0 ${item.radius * 2 + 100} ${item.radius * 2 + 100}`}
            >
              <defs>
                <linearGradient id={`grad-${idx}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f5c62d" stopOpacity="0" />
                  <stop offset="100%" stopColor="#f5c62d" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <motion.circle
                cx={item.radius + 50}
                cy={item.radius + 50}
                r={item.radius}
                fill="none"
                stroke={`url(#grad-${idx})`}
                strokeWidth="1"
                strokeDasharray="40 1000" // Small minute line
                animate={{
                  rotate: item.direction * 360,
                }}
                transition={{
                  duration: item.duration,
                  repeat: Infinity,
                  ease: "linear",
                  delay: -item.delay,
                }}
                style={{ originX: "50%", originY: "50%" }}
              />
            </svg>

            {/* Orbiting Pill */}
            <motion.div
              animate={{
                rotate: item.direction * 360,
              }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                ease: "linear",
                delay: -item.delay,
              }}
              className="absolute flex items-center justify-center"
              style={{
                width: item.radius * 2,
                height: item.radius * 2,
              }}
            >
              <motion.div
                animate={{
                  rotate: item.direction * -360,
                }}
                transition={{
                  duration: item.duration,
                  repeat: Infinity,
                  ease: "linear",
                  delay: -item.delay,
                }}
                className="absolute right-0 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white/80 text-xs md:text-sm whitespace-nowrap shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                style={{
                  transform: `translateX(50%)`,
                }}
              >
                {item.text}
              </motion.div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[#b1b2b2] text-xl md:text-3xl font-light mb-4"
        >
          Digital marketing Agency
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-6xl md:text-9xl font-bold tracking-tight mb-8"
        >
          <span className="bg-[linear-gradient(180deg,#f5c62d_0%,#a16c24_100%)] bg-clip-text text-transparent">
            GreedyWings
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-white/90 text-xl md:text-3xl font-medium tracking-wide"
        >
          Looks good. Works better. Priced right.
        </motion.p>
      </div>
    </section>
  );
};
