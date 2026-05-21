import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Nav() {
  const location = useLocation();
  const navigate = useNavigate();
  const isDocs = location.pathname === "/docs";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-800 bg-black/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <button
          onClick={() => navigate("/")}
          className="text-neon font-bold text-lg tracking-tight hover:opacity-80 transition-opacity"
        >
          <span className="text-gray-500">~/$ </span>cmdstr
        </button>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Ceeejeey/cmdstr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-neon transition-colors text-sm font-sans"
          >
            GitHub
          </a>
          <motion.button
            onClick={() => navigate(isDocs ? "/" : "/docs")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-1.5 rounded text-sm font-sans transition-all ${
              isDocs
                ? "bg-neon text-black font-bold"
                : "border border-neon/50 text-neon hover:bg-neon/10"
            }`}
          >
            {isDocs ? "← Home" : "📖 Docs"}
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
