import { motion } from "framer-motion";

const features = [
  {
    icon: "⚡",
    title: "Auto-Capture",
    desc: "Every command, exit code, duration, working directory, and hostname — captured automatically.",
  },
  {
    icon: "🔍",
    title: "Full-Text Search",
    desc: "Fuzzy search across commands, tags, and annotations. Find anything instantly.",
  },
  {
    icon: "🏷️",
    title: "Flexible Tagging",
    desc: "Tag commands by ID, short-ID prefix, or any substring. Run tagged commands with one word.",
  },
  {
    icon: "📝",
    title: "Annotations & Bookmarks",
    desc: "Add explanatory notes to commands and bookmark your favourites for quick access.",
  },
  {
    icon: "📊",
    title: "Statistics & Analytics",
    desc: "View execution counts, success ratios, bookmark distributions, and timeframes.",
  },
  {
    icon: "📤",
    title: "Export & Share",
    desc: "Export your history cleanly to pretty JSON or standard CSV.",
  },
  {
    icon: "🎨",
    title: "Interactive TUI",
    desc: "Premium hacker-themed terminal UI with active panel highlighting, clipboard copy, and more.",
  },
  {
    icon: "🐚",
    title: "Multi-Shell Support",
    desc: "Self-filtering hooks for Bash, Zsh, and Fish with loop-capture prevention.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative z-10 py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-neon">Features</span>
          </h2>
          <p className="text-gray-400 font-sans max-w-2xl mx-auto">
            Everything you need to never lose a terminal command again.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.02, borderColor: "#00ff41" }}
              className="border border-gray-800 rounded-lg p-6 bg-black/50 backdrop-blur transition-all cursor-default"
            >
              <span className="text-2xl mb-3 block">{f.icon}</span>
              <h3 className="text-neon font-bold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm font-sans leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
