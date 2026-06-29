import { motion } from "framer-motion";
import banner from "../assets/banner.webp";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Banner */}
      <img
        src={banner}
        alt="Birthday Banner"
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          maskImage: "linear-gradient(to bottom, black 85%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 85%, transparent 100%)",
        }}
      />
      {/* Bottom Fade */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent via-[#f7eaf3]/20 to-[#f7eaf3]" />{" "}
      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-black text-pink-500 drop-shadow-sm md:text-8xl"
        >
          Happy Birthday!
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-black text-pink-500 drop-shadow-sm md:text-8xl"
        >
          To Me{" "}
        </motion.h2>

        <p className="mt-4 text-xl font-medium text-slate-900 md:text-2xl">
          July • Birthday Week 🎉
        </p>
      </div>
      {/* 3 Days Left Badge */}
      <motion.div
        className="absolute right-6 top-6 z-20"
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="rounded-full  bg-pink-500 text-white px-6 py-4 text-lg font-semibold shadow-xl backdrop-blur">
          1.July
        </div>
      </motion.div>
    </section>
  );
}
