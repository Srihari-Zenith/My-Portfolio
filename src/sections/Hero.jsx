
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Sparkles,
} from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#11111b] px-5 pb-12 pt-24 sm:px-8 md:px-12 md:pb-16"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px] md:h-96 md:w-96" />
      <div className="pointer-events-none absolute bottom-10 left-0 h-64 w-64 rounded-full bg-purple-600/5 blur-[110px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-10 lg:gap-16">

        {/* Introduction */}
        <div className="w-full min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/5 px-4 py-2 text-sm text-violet-300"
          >
            <Sparkles size={15} className="shrink-0" />
            <span>Welcome to my portfolio</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mb-3 text-base text-gray-400 md:text-lg"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="text-5xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl md:text-6xl lg:text-7xl"
          >
            Sri Hari
            <span className="text-violet-400"> R.</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-5 max-w-xl text-xl font-medium leading-snug text-gray-300 sm:text-2xl"
          >
            AI & Data Science Student
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-6 max-w-xl text-base leading-8 text-gray-400 md:text-lg"
          >
            Passionate about Artificial Intelligence, Machine Learning
            and Data Analytics. Exploring innovative ideas and
            building intelligent solutions through technology.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-violet-400 px-6 py-3 font-semibold text-[#11111b] transition-all duration-300 hover:-translate-y-1 hover:bg-violet-300"
            >
              <span>Explore Projects</span>
              <ArrowUpRight size={18} className="shrink-0" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-400 hover:text-violet-300"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <a
              href="https://github.com/Srihari-Zenith"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit GitHub profile"
              className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-violet-300"
            >
              <Code2 size={20} className="shrink-0" />
              <span>GitHub</span>
              <ExternalLink size={13} className="shrink-0 opacity-60" />
            </a>

            <a
              href="https://www.linkedin.com/in/sri-hari-r-zenith/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit LinkedIn profile"
              className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-violet-300"
            >
              <ExternalLink size={19} className="shrink-0" />
              <span>LinkedIn</span>
              <ExternalLink size={13} className="shrink-0 opacity-60" />
            </a>
          </motion.div>
        </div>

        {/* Animated Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex min-h-[300px] items-center justify-center sm:min-h-[380px] md:min-h-[460px]"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-60 w-60 items-center justify-center rounded-full border border-violet-400/20 sm:h-72 sm:w-72 md:h-80 md:w-80"
          >
            <div className="absolute inset-5 rounded-full border border-violet-400/20" />

            <div className="h-40 w-40 rounded-full bg-gradient-to-br from-violet-500/40 via-purple-900/30 to-[#11111b] shadow-[0_0_100px_rgba(139,92,246,0.25)] blur-[2px] sm:h-48 sm:w-48 md:h-56 md:w-56" />

            <div className="absolute right-12 top-8 h-3 w-3 rounded-full bg-violet-300 shadow-[0_0_20px_#a78bfa]" />

            <div className="absolute bottom-12 left-8 h-2 w-2 rounded-full bg-purple-300 shadow-[0_0_15px_#c4b5fd]" />
          </motion.div>

          {/* Floating Information Card */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-2 right-0 rounded-2xl border border-white/10 bg-[#1c1b2b]/90 px-5 py-4 shadow-xl backdrop-blur-xl sm:bottom-5 sm:right-3"
          >
            <p className="text-xs text-gray-400">
              Currently exploring
            </p>
            <p className="mt-1 font-medium text-white">
              AI & Innovation
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator - Desktop */}
      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gray-500 md:flex"
      >
        <span className="text-xs uppercase tracking-[0.2em]">
          Scroll to explore
        </span>
        <ArrowDown size={17} />
      </motion.div>
    </section>
  );
}

export default Hero;
