export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-gray-800 py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-gray-500 text-sm font-mono">
          <span className="text-neon">cmdstr</span> v0.1.6 — MIT License
        </div>
        <div className="flex items-center gap-6 text-sm">
          <a
            href="https://github.com/Ceeejeey/cmdstr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-neon transition-colors font-sans"
          >
            GitHub
          </a>
          <a
            href="https://github.com/Ceeejeey/cmdstr/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-neon transition-colors font-sans"
          >
            Releases
          </a>
          <a
            href="https://github.com/Ceeejeey/cmdstr/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-neon transition-colors font-sans"
          >
            Issues
          </a>
        </div>
        <div className="text-gray-600 text-xs font-mono">
          <span className="text-gray-700">$ </span>
          <span className="text-gray-500">built with ❤ By CeeeJeey</span>
        </div>
      </div>
    </footer>
  );
}
