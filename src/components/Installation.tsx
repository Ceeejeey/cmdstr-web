import { motion } from "framer-motion";
import { useState } from "react";

const ppaSteps = [
  "sudo add-apt-repository ppa:gihan0205/ppa",
  "sudo apt update",
  "sudo apt install cmdstr",
];

const sourceSteps = [
  "git clone https://github.com/ceeejeey/cmdstr.git",
  "cd cmdstr",
  "cargo build --release",
  "sudo cp target/release/cmdstr /usr/local/bin/",
  "cmdstr install",
];

export default function Installation() {
  const [tab, setTab] = useState<"ppa" | "source">("ppa");

  const steps = tab === "ppa" ? ppaSteps : sourceSteps;

  return (
    <section id="install" className="relative z-10 py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-neon">Installation</span>
          </h2>
          <p className="text-gray-400 font-sans">
            Get cmdstr on your system in minutes.
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 mb-8">
          <button
            onClick={() => setTab("ppa")}
            className={`px-6 py-2 rounded font-sans transition-all ${
              tab === "ppa"
                ? "bg-neon text-black font-bold"
                : "border border-gray-700 text-gray-400 hover:border-neon/50"
            }`}
          >
            PPA (Ubuntu / Debian)
          </button>
          <button
            onClick={() => setTab("source")}
            className={`px-6 py-2 rounded font-sans transition-all ${
              tab === "source"
                ? "bg-neon text-black font-bold"
                : "border border-gray-700 text-gray-400 hover:border-neon/50"
            }`}
          >
            From Source
          </button>
        </div>

        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-800 rounded-lg overflow-hidden"
        >
          <div className="bg-matrix-light px-4 py-2 border-b border-gray-800 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-gray-500 text-sm ml-2 font-sans">terminal — cmdstr install</span>
          </div>
          <div className="p-4 md:p-6 bg-black/80 font-mono text-sm">
            {tab === "ppa" && (
              <div className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded text-yellow-400 text-xs font-sans">
                ⚠ If you get a NO_PUBKEY error, run: sudo apt-key adv --keyserver keyserver.ubuntu.com --recv-keys 58CBF0A2D6469234
              </div>
            )}
            {steps.map((step, i) => (
              <div key={i} className="mb-1.5">
                <span className="text-gray-500">$ </span>
                <span className="text-neon">{step}</span>
              </div>
            ))}
            {tab === "ppa" && (
              <div className="mt-4 text-gray-500 text-xs">
                <span className="text-neon"># </span>After installation: cmdstr install
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
