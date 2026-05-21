import { motion } from "framer-motion";

export default function Demo() {
  return (
    <section id="demo" className="relative z-10 py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-neon">Live Demo</span>
          </h2>
          <p className="text-gray-400 font-sans">
            Watch cmdstr in action — capture, search, tag, and execute.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-gray-800 rounded-lg overflow-hidden bg-black/50 backdrop-blur"
        >
          <div className="bg-matrix-light px-4 py-2 border-b border-gray-800 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-gray-500 text-xs ml-2 font-sans">cmdstr demo</span>
          </div>
          <div className="relative">
            <img
              src="/cmdstr_.gif"
              alt="cmdstr TUI Demo"
              className="w-full h-auto"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {[
            { key: "Tab", desc: "Cycle focus between panels" },
            { key: "j/k", desc: "Navigate command list" },
            { key: "/", desc: "Search history" },
            { key: "t", desc: "Tag selected command" },
            { key: "Enter", desc: "Run selected command" },
            { key: "S", desc: "Toggle Sudo Mode" },
            { key: "c", desc: "Copy to clipboard" },
            { key: "?", desc: "Open manual" },
            { key: "q", desc: "Quit TUI" },
          ].map((k) => (
            <div
              key={k.key}
              className="border border-gray-800 rounded px-3 py-2 text-center"
            >
              <kbd className="text-neon font-bold text-sm">{k.key}</kbd>
              <span className="text-gray-500 text-xs font-sans ml-2">{k.desc}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
