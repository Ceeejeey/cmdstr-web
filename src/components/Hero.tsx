import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const taglines = [
  "Never lose a command again.",
  "Your terminal, supercharged.",
  "Capture. Search. Execute.",
  "The command memory you always wanted.",
];

export default function Hero() {
  const [displayed, setDisplayed] = useState("");
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((prev) => (prev + 1) % taglines.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let i = 0;
    setDisplayed("");
    const typing = setInterval(() => {
      if (i < taglines[idx].length) {
        setDisplayed(taglines[idx].slice(0, i + 1));
        i++;
      } else {
        clearInterval(typing);
      }
    }, 60);
    return () => clearInterval(typing);
  }, [idx]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-16">
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-6 px-4 py-2 border border-neon/30 rounded text-sm text-neon/70 tracking-widest uppercase flicker">
            v0.1.6 — Latest Release
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-bold mb-6 tracking-tight"
        >
          <span className="text-neon glitch">cmdstr</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-gray-400 mb-4 font-sans min-h-[2.5rem]"
        >
          Smart command storage & recall for your terminal
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-10 font-mono"
        >
          <span className="text-gray-500">$ </span>
          <span className="text-neon typing-cursor inline-block whitespace-nowrap overflow-hidden align-bottom">
            {displayed}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="#download"
            className="px-8 py-3 bg-neon text-black font-bold rounded hover:brightness-110 transition-all glow font-sans text-lg"
          >
            Download Now
          </a>
          <a
            href="#install"
            className="px-8 py-3 border border-neon/50 text-neon rounded hover:bg-neon/10 transition-all font-sans text-lg"
          >
            Install via PPA
          </a>
          <a
            href="https://github.com/Ceeejeey/cmdstr"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-gray-700 text-gray-400 rounded hover:border-gray-500 hover:text-gray-300 transition-all font-sans text-lg"
          >
            GitHub →
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-16"
        >
          <div className="inline-block border border-neon/20 rounded-lg p-4 bg-black/60 backdrop-blur max-w-2xl mx-auto text-left">
            <div className="text-gray-500 text-sm mb-2">// Installation</div>
            <div className="text-neon">
              <span className="text-gray-500">$ </span>
              sudo add-apt-repository ppa:gihan0205/ppa
            </div>
            <div className="text-neon">
              <span className="text-gray-500">$ </span>
              sudo apt update && sudo apt install cmdstr
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-neon/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
