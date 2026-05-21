import { motion } from "framer-motion";

const downloads = [
  {
    name: "cmdstr_0.1.6-1_amd64.deb",
    url: "https://github.com/Ceeejeey/cmdstr/releases/download/v0.1.6/cmdstr_0.1.6-1_amd64.deb",
    desc: "Debian / Ubuntu package",
    icon: "📦",
  },
  {
    name: "cmdstr-linux-amd64.tar.gz",
    url: "https://github.com/Ceeejeey/cmdstr/releases/download/v0.1.6/cmdstr-linux-amd64.tar.gz",
    desc: "Linux tarball (static binary)",
    icon: "📁",
  },
];

export default function Download() {
  return (
    <section id="download" className="relative z-10 py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-neon">Download</span>
          </h2>
          <p className="text-gray-400 font-sans">
            Grab the latest release — v0.1.6
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {downloads.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.03, borderColor: "#00ff41" }}
              className="border border-gray-800 rounded-lg p-6 bg-black/50 backdrop-blur block group"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-neon font-bold mb-1 truncate group-hover:underline">
                    {item.name}
                  </h3>
                  <p className="text-gray-400 text-sm font-sans">{item.desc}</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                    <span className="inline-block w-2 h-2 rounded-full bg-neon" />
                    Download
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-gray-800 rounded-lg p-6 bg-black/50 backdrop-blur text-center"
        >
          <h3 className="text-xl font-bold text-neon mb-3">PPA Installation</h3>
          <p className="text-gray-400 font-sans mb-4">
            For Ubuntu / Debian users — install directly from the PPA:
          </p>
          <div className="inline-block text-left bg-black/80 border border-gray-800 rounded p-3 font-mono text-sm">
            <div>
              <span className="text-gray-500">$ </span>
              <span className="text-neon">sudo add-apt-repository ppa:gihan0205/ppa</span>
            </div>
            <div>
              <span className="text-gray-500">$ </span>
              <span className="text-neon">sudo apt update && sudo apt install cmdstr</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
