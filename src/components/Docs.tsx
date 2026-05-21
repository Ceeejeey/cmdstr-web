import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const sections = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <>
        <p className="text-gray-300 font-sans leading-relaxed mb-4">
          <strong className="text-neon">cmdstr</strong> is a smart command storage and recall tool for the terminal.
          It automatically captures every command you run, stores it in a local SQLite database, and lets you search,
          tag, annotate, bookmark, and re-run commands with ease. It also ships with a premium hacker-themed
          interactive TUI for browsing and managing your command history.
        </p>
        <p className="text-gray-400 font-sans italic">
          Never lose that complicated <code className="text-neon bg-neon/10 px-1.5 py-0.5 rounded text-sm">ffmpeg</code>{" "}
          incantation or that perfect <code className="text-neon bg-neon/10 px-1.5 py-0.5 rounded text-sm">docker</code> command again.
        </p>
      </>
    ),
  },
  {
    id: "features",
    title: "Features",
    content: (
      <ul className="space-y-2 font-sans">
        {[
          ["Auto-capture", "every command, exit code, duration, working directory, and hostname."],
          ["Self-Filtering Shell Hooks", "Bash, Zsh, and Fish hooks that ignore cmdstr commands to prevent loop capturing."],
          ["Flexible Tagging UX", "Search and tag commands using a 26-character ID, short-ID prefix, or substring."],
          ["Input Validation", "Prevents clutter by rejecting empty and whitespace-only command records."],
          ["Full-text search", "Fuzzy search commands, tags, and notes."],
          ["Annotations", "Add explanatory notes or bookmark favourites."],
          ["Statistics & Analytics", "View execution counts, success ratios, bookmark distributions."],
          ["Export", "Export history to pretty JSON or standard CSV."],
          ["Direct execution", "Run tagged commands with cmdstr run {'<tag>'} or just cmdstr {'<tag>'}."],
          ["Interactive TUI", "Premium hacker-themed dashboard with active panel highlighting, clipboard copy, and manual popup."],
        ].map(([label, desc]) => (
          <li key={label} className="flex items-start gap-2">
            <span className="text-neon mt-1.5 shrink-0">▸</span>
            <div>
              <strong className="text-neon">{label}</strong>
              <span className="text-gray-400"> — {desc}</span>
            </div>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "installation",
    title: "Installation",
    content: (
      <>
        <h3 className="text-neon font-bold text-lg mb-3">From PPA (Ubuntu / Debian)</h3>
        <div className="bg-black/60 border border-gray-800 rounded-lg mb-4 overflow-hidden">
          <div className="bg-matrix-light px-4 py-2 border-b border-gray-800 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-gray-500 text-xs ml-2">terminal</span>
          </div>
          <div className="p-4 font-mono text-sm space-y-1">
            <div><span className="text-gray-500">$ </span><span className="text-neon">sudo add-apt-repository ppa:gihan0205/ppa</span></div>
            <div><span className="text-gray-500">$ </span><span className="text-neon">sudo apt update</span></div>
            <div><span className="text-gray-500">$ </span><span className="text-neon">sudo apt install cmdstr</span></div>
          </div>
        </div>

        <div className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded">
          <p className="text-yellow-400 text-sm font-sans">
            <strong>Troubleshooting:</strong> If you get a NO_PUBKEY error, manually add the key:
          </p>
          <div className="mt-2 font-mono text-sm">
            <div><span className="text-gray-500">$ </span><span className="text-neon">sudo apt-key adv --keyserver keyserver.ubuntu.com --recv-keys 58CBF0A2D6469234</span></div>
            <div><span className="text-gray-500">$ </span><span className="text-neon">sudo apt update && sudo apt install cmdstr</span></div>
          </div>
        </div>

        <h3 className="text-neon font-bold text-lg mb-3 mt-6">From Source</h3>
        <div className="bg-black/60 border border-gray-800 rounded-lg mb-4 overflow-hidden">
          <div className="bg-matrix-light px-4 py-2 border-b border-gray-800 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-gray-500 text-xs ml-2">terminal</span>
          </div>
          <div className="p-4 font-mono text-sm space-y-1">
            <div><span className="text-gray-500">$ </span><span className="text-neon">git clone https://github.com/ceeejeey/cmdstr.git</span></div>
            <div><span className="text-gray-500">$ </span><span className="text-neon">cd cmdstr</span></div>
            <div><span className="text-gray-500">$ </span><span className="text-neon">cargo build --release</span></div>
            <div><span className="text-gray-500">$ </span><span className="text-neon">sudo cp target/release/cmdstr /usr/local/bin/</span></div>
          </div>
        </div>

        <h3 className="text-neon font-bold text-lg mb-3 mt-6">Install Shell Hooks</h3>
        <div className="bg-black/60 border border-gray-800 rounded-lg overflow-hidden">
          <div className="p-4 font-mono text-sm">
            <div><span className="text-gray-500">$ </span><span className="text-neon">cmdstr install</span></div>
          </div>
        </div>
        <p className="text-gray-400 text-sm font-sans mt-2">
          Auto-detects your active shell (Bash, Zsh, Fish) and installs optimized hook scripts with loop-prevention. Restart your shell or source the profile.
        </p>
      </>
    ),
  },
  {
    id: "quickstart",
    title: "Quick Start",
    content: (
      <div className="bg-black/60 border border-gray-800 rounded-lg overflow-hidden">
        <div className="bg-matrix-light px-4 py-2 border-b border-gray-800 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-gray-500 text-xs ml-2">terminal — quick start</span>
        </div>
        <div className="p-4 font-mono text-sm space-y-1">
          {[
            ["# Show comprehensive global help", true],
            ["cmdstr --help", false],
            ["", true],
            ["# Search your command history", true],
            ["cmdstr search docker", false],
            ["", true],
            ['# Tag a command', true],
            ['cmdstr tag "docker run -d nginx" webserver,nginx', false],
            ["", true],
            ["# Run a tagged command", true],
            ["cmdstr run webserver", false],
            ["# Or shorthand:", true],
            ["cmdstr webserver", false],
            ["", true],
            ["# Launch the premium interactive TUI", true],
            ["cmdstr tui", false],
            ["", true],
            ["# View analytics and usage stats", true],
            ["cmdstr stats", false],
          ].map(([text, isComment], i) => (
            <div key={i} className={isComment ? "text-gray-600" : ""}>
              {isComment ? (
                <span className="text-gray-600"># {text}</span>
              ) : (
                <><span className="text-gray-500">$ </span><span className="text-neon">{text}</span></>
              )}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "commands",
    title: "Commands & CLI Documentation",
    content: (
      <div className="space-y-8 font-sans">
        {[
          {
            name: "capture",
            desc: "Called automatically by shell hooks. Records a command, its exit code, duration, working directory, hostname, and session ID.",
            code: 'cmdstr capture "docker ps -a" 0 234 /home/user abc123-session',
          },
          {
            name: "add",
            desc: "Saves a command snippet directly into history without running it. Useful for preserving command templates.",
            code: 'cmdstr add "sudo systemctl restart nginx" --tag nginx,systemd --note "Restart after config change"',
            flags: [
              ["-t, --tag", "Comma-separated tags"],
              ["-n, --note", "Explanation note or description"],
              ["--exit-code", "Exit code (default: 0)"],
              ["--duration", "Run duration in ms (default: 0)"],
            ],
          },
          {
            name: "search / list",
            desc: "Fuzzy matches commands, tags, and annotations. Outputs formatted tables or pretty JSON.",
            code: "cmdstr search docker",
            examples: [
              "cmdstr search --tag nginx",
              "cmdstr search --failed --last 24",
              "cmdstr search --bookmarks",
              "cmdstr search --freq",
            ],
            flags: [
              ["query", "Fuzzy match keyword query"],
              ["-t, --tag", "Filter by specific tag name"],
              ["--last", "Only show commands from last N hours"],
              ["--failed", "Only show failed commands"],
              ["--freq", "Show command frequency stats"],
              ["--bookmarks", "Show bookmarked commands only"],
              ["-l, --limit", "Limit results (default: 30)"],
              ["--json", "Format output as pretty JSON"],
            ],
          },
          {
            name: "tag",
            desc: "Binds tag names to a command. Locate commands via exact 26-char ULID, short ID prefix, or raw command text substring.",
            code: 'cmdstr tag 01H6W4A5G6C8D9E8F7A6B5C4D3 docker,dev',
            examples: [
              "cmdstr tag 01H6W4A5 quickstart",
              'cmdstr tag "ffmpeg -i input.mp4" video,ffmpeg',
            ],
          },
          {
            name: "annotate / note",
            desc: "Add explanatory descriptions or bookmark specific commands.",
            code: 'cmdstr annotate 01H6W4A5 "Starts Next.js dev server"',
            flags: [
              ["--bookmark", "Mark target command as bookmark"],
            ],
          },
          {
            name: "stats",
            desc: "View analytics and history aggregates.",
            code: "cmdstr stats",
            examples: ["cmdstr stats --json"],
          },
          {
            name: "install",
            desc: "Configure shell capture hooks for your shell.",
            code: "cmdstr install",
            examples: [
              "cmdstr install --shell zsh",
              "cmdstr install --bin-path /usr/local/bin/cmdstr",
            ],
          },
          {
            name: "export",
            desc: "Export database records to stdout or a file.",
            code: "cmdstr export --format json",
            examples: ["cmdstr export --format csv --output ~/history_backup.csv"],
          },
          {
            name: "run",
            desc: "Execute a tagged command with a safety prompt.",
            code: "cmdstr run webserver",
          },
        ].map((cmd) => (
          <div key={cmd.name} className="border border-gray-800 rounded-lg p-5 bg-black/40">
            <h3 className="text-neon font-bold text-lg mb-2">
              <span className="text-gray-500">$ </span>{cmd.name}
            </h3>
            <p className="text-gray-400 mb-3">{cmd.desc}</p>
            <div className="bg-black/60 border border-gray-800 rounded p-3 font-mono text-sm mb-3">
              <span className="text-gray-500">$ </span><span className="text-neon">{cmd.code}</span>
            </div>
            {cmd.examples && (
              <div className="mb-3">
                <p className="text-gray-500 text-xs mb-1 uppercase tracking-wider">Examples:</p>
                {cmd.examples.map((ex) => (
                  <div key={ex} className="bg-black/40 border border-gray-800 rounded p-2 font-mono text-sm mb-1">
                    <span className="text-gray-500">$ </span><span className="text-neon">{ex}</span>
                  </div>
                ))}
              </div>
            )}
            {cmd.flags && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-800">
                      <th className="text-left text-neon py-1 pr-4 font-bold">Flag</th>
                      <th className="text-left text-gray-400 py-1 font-sans font-normal">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cmd.flags.map(([flag, desc]) => (
                      <tr key={flag} className="border-b border-gray-800/50">
                        <td className="py-1.5 pr-4">
                          <code className="text-neon bg-neon/10 px-1.5 py-0.5 rounded text-xs">{flag}</code>
                        </td>
                        <td className="py-1.5 text-gray-400 font-sans text-xs">{desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "tui",
    title: "Interactive TUI",
    content: (
      <>
        <p className="text-gray-300 font-sans mb-6">
          Launch the premium hacker-themed dashboard to explore your history dynamically:
        </p>
        <div className="bg-black/60 border border-gray-800 rounded-lg mb-6 overflow-hidden">
          <div className="p-4 font-mono text-sm">
            <span className="text-gray-500">$ </span><span className="text-neon">cmdstr tui</span>
          </div>
        </div>

        <h3 className="text-neon font-bold text-lg mb-3">Premium UI Features</h3>
        <ul className="space-y-2 font-sans mb-6">
          {[
            "Active Panel Highlighting — active borders glow in green, dimmed when inactive",
            "Focus Cycling — Tab to cycle between Command List and Details panels",
            "Clipboard copy — Press c to copy selected command to clipboard",
            "Welcome Screen Overlay — first-run experience for empty databases",
            "Inline Input Placeholders — gray placeholder hints that fade as you type",
            "TUI Help & Manual Popup — Press ? or F1 for categorized manual",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="text-neon mt-1.5 shrink-0">▸</span>
              <span className="text-gray-400">{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="text-neon font-bold text-lg mb-3">Keybindings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: "Navigation", keys: [
              ["Tab", "Switch focus between panels"],
              ["↑/↓ or j/k", "Navigate / scroll"],
              ["g / G", "Top / Bottom"],
              ["? / F1", "Open manual"],
            ]},
            { title: "Actions", keys: [
              ["Enter", "Run selected command"],
              ["r", "Run arbitrary command"],
              ["S", "Toggle Sudo Mode"],
            ]},
            { title: "Database", keys: [
              ["/ or s", "Search history"],
              ["t", "Add/edit tags"],
              ["n or a", "Add/edit note"],
              ["b", "Toggle bookmark"],
              ["d", "Delete command"],
              ["i", "View analytics"],
              ["e", "Export history"],
            ]},
            { title: "Exit", keys: [
              ["Esc", "Clear / cancel / dismiss"],
              ["q", "Quit TUI"],
              ["Ctrl+C", "Instant quit"],
            ]},
          ].map((group) => (
            <div key={group.title} className="border border-gray-800 rounded-lg p-4 bg-black/40">
              <h4 className="text-neon font-bold text-sm mb-3 uppercase tracking-wider">{group.title}</h4>
              <div className="space-y-2">
                {group.keys.map(([key, desc]) => (
                  <div key={key} className="flex items-center gap-2 text-sm">
                    <kbd className="text-neon font-bold bg-neon/10 px-2 py-0.5 rounded text-xs min-w-[5rem]">{key}</kbd>
                    <span className="text-gray-400 font-sans">{desc}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "hooks",
    title: "Shell Integration Hooks",
    content: (
      <>
        <h3 className="text-neon font-bold text-lg mb-3">How it works</h3>
        <p className="text-gray-300 font-sans mb-4">
          Startup hooks configure pre-execution traps or event registers based on shell environments. As commands complete,
          hooks query the target command text, timestamps, exit code, working directory, and session ID.
        </p>
        <p className="text-gray-400 font-sans mb-6">
          Data is captured asynchronously ensuring cmdstr never blocks your shell.
        </p>

        <h3 className="text-neon font-bold text-lg mb-3">Recursive Capture Prevention</h3>
        <ul className="space-y-2 font-sans">
          {[
            ["Bash", "native trap matching ignores all inputs starting with cmdstr"],
            ["Zsh", "native add-zsh-hook preexec with immediate checks to bypass recursive loops"],
            ["Fish", "standard post-execution ignores inputs containing cmdstr structures"],
          ].map(([shell, desc]) => (
            <li key={shell} className="flex items-start gap-2">
              <span className="text-neon mt-1.5 shrink-0">▸</span>
              <div>
                <strong className="text-neon">{shell}:</strong>
                <span className="text-gray-400"> {desc}</span>
              </div>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "storage",
    title: "Data Storage",
    content: (
      <>
        <p className="text-gray-300 font-sans mb-4">
          cmdstr follows the XDG Base Directory Specification:
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left text-neon py-2 pr-6 font-bold">Path</th>
                <th className="text-left text-gray-400 py-2 font-sans font-normal">Purpose</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["$XDG_DATA_HOME/cmdstr/commands.db", "SQLite database"],
                ["$XDG_CONFIG_HOME/cmdstr/config.toml", "Configuration settings"],
              ].map(([path, purpose]) => (
                <tr key={path} className="border-b border-gray-800/50">
                  <td className="py-2 pr-6"><code className="text-neon bg-neon/10 px-1.5 py-0.5 rounded text-xs">{path}</code></td>
                  <td className="py-2 text-gray-400 font-sans">{purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-black/40 border border-gray-800 rounded p-3">
          <p className="text-gray-500 text-sm font-sans">
            Defaults: <code className="text-gray-400 bg-gray-900 px-1.5 py-0.5 rounded">~/.local/share/</code> for data,{" "}
            <code className="text-gray-400 bg-gray-900 px-1.5 py-0.5 rounded">~/.config/</code> for config.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "development",
    title: "Building & Development",
    content: (
      <div className="bg-black/60 border border-gray-800 rounded-lg overflow-hidden">
        <div className="bg-matrix-light px-4 py-2 border-b border-gray-800 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-gray-500 text-xs ml-2">terminal — dev</span>
        </div>
        <div className="p-4 font-mono text-sm space-y-1">
          {[
            ["# Debug build", true],
            ["cargo build", false],
            ["", true],
            ["# Release build", true],
            ["cargo build --release", false],
            ["", true],
            ["# Run comprehensive test suite (70+ tests)", true],
            ["cargo test", false],
            ["", true],
            ["# Check code formatting & warnings", true],
            ["cargo clippy", false],
          ].map(([text, isComment], i) => (
            <div key={i}>
              {isComment ? (
                <span className="text-gray-600"># {text}</span>
              ) : (
                <><span className="text-gray-500">$ </span><span className="text-neon">{text}</span></>
              )}
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function Docs() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map((s) => document.getElementById(s.id));
      const scrollPos = window.scrollY + 120;
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i];
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-6xl mx-auto px-4 flex gap-8">
        <aside className="hidden lg:block w-64 shrink-0">
          <nav className="sticky top-20 border border-gray-800 rounded-lg p-4 bg-black/60 backdrop-blur">
            <h3 className="text-neon font-bold text-sm uppercase tracking-wider mb-3">Contents</h3>
            <ul className="space-y-1">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`block text-sm py-1.5 px-2 rounded transition-all font-sans ${
                      activeSection === s.id
                        ? "bg-neon/10 text-neon border-l-2 border-neon"
                        : "text-gray-500 hover:text-gray-300 border-l-2 border-transparent"
                    }`}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="flex-1 min-w-0 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              <span className="text-gray-500">~/$ </span>
              <span className="text-neon glitch">cmdstr</span>
              <span className="text-gray-500"> --help</span>
            </h1>
            <p className="text-gray-500 font-sans">Complete command reference & documentation</p>
          </motion.div>

          <div className="space-y-12">
            {sections.map((s, i) => (
              <motion.section
                key={s.id}
                id={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.05 }}
              >
                <h2 className="text-2xl md:text-3xl font-bold mb-6 pb-3 border-b border-gray-800">
                  <span className="text-gray-500">// </span>
                  <span className="text-neon">{s.title}</span>
                </h2>
                {s.content}
              </motion.section>
            ))}
          </div>

          <div className="mt-16 p-6 border border-gray-800 rounded-lg bg-black/40 text-center">
            <p className="text-gray-500 font-sans mb-4">cmdstr is MIT Licensed</p>
            <a
              href="https://github.com/Ceeejeey/cmdstr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2 border border-neon/50 text-neon rounded hover:bg-neon/10 transition-all font-sans"
            >
              View on GitHub →
            </a>
          </div>
        </main>
      </div>
    </div>
  );
}
