import { motion } from "framer-motion";
import { useState } from "react";

const screenshots = [
  {
    src: "/cmdstr_tui.png",
    alt: "cmdstr TUI Main Dashboard",
    label: "TUI Dashboard",
    wide: true,
  },
  {
    src: "/cmdstr_tui_output.png",
    alt: "cmdstr TUI Output Panel",
    label: "Output Panel",
    wide: false,
  },
  {
    src: "/cmdstr_stats.png",
    alt: "cmdstr Statistics",
    label: "Analytics & Stats",
    wide: false,
  },
  {
    src: "/cmdstr_sudo_mode.png",
    alt: "cmdstr Sudo Mode",
    label: "Sudo Mode",
    wide: false,
  },
  {
    src: "/cmdstr_sudo_password_popup_layer.png",
    alt: "cmdstr Sudo Password Popup",
    label: "Sudo Password Prompt",
    wide: false,
  },
  {
    src: "/cmdstr_bookmarked_command.png",
    alt: "cmdstr Bookmarked Command",
    label: "Bookmarks",
    wide: true,
  },
];

export default function Screenshots() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="screenshots" className="relative z-10 py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-neon">Screenshots</span>
          </h2>
          <p className="text-gray-400 font-sans">
            See cmdstr in action.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-max">
          {screenshots.map((s, i) => (
            <motion.div
              key={s.alt}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`${s.wide ? "md:col-span-2" : ""} group cursor-pointer`}
              onClick={() => setLightbox(s.src)}
            >
              <div className="border border-gray-800 rounded-lg overflow-hidden bg-black/50 backdrop-blur transition-all hover:border-neon/50">
                <div className="bg-matrix-light px-4 py-2 border-b border-gray-800 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-gray-500 text-xs ml-2 font-sans">{s.label}</span>
                </div>
                <img
                  src={s.src}
                  alt={s.alt}
                  className="w-full h-auto object-cover transition-opacity group-hover:opacity-90"
                  loading="lazy"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightbox(null)}
        >
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={lightbox}
            alt="Lightbox"
            className="max-w-full max-h-[90vh] object-contain rounded border border-gray-700"
          />
        </div>
      )}
    </section>
  );
}
