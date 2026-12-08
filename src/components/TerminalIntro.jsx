import { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, CornerDownLeft } from 'lucide-react';
import { TERMINAL_PRESETS } from '../data/portfolioData';

const QUICK_COMMANDS = ['whoami', 'stack', 'clubs', 'focus', 'help'];

export default function TerminalIntro() {
  const [history, setHistory] = useState([
    { cmd: 'whoami', lines: TERMINAL_PRESETS.whoami },
  ]);
  const [input, setInput] = useState('');

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const output = TERMINAL_PRESETS[cmd] || [
      `command not found: "${cmd}". Try: whoami, stack, clubs, focus, help, or clear.`,
    ];

    setHistory((prev) => [...prev.slice(-4), { cmd, lines: output }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
      className="mx-auto mt-4 max-w-5xl px-4 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/[0.09] bg-slate-900 text-slate-100 shadow-2xl shadow-slate-950/20">
        {/* Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-slate-950/70 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <Terminal className="h-3.5 w-3.5 text-cyan-400" />
              yuvraj@vit-chennai: ~/portfolio
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-cyan-300 transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Terminal Body */}
        <div className="space-y-3 p-4 font-mono text-xs sm:p-5 sm:text-[13px]">
          {history.length === 0 && (
            <p className="text-slate-500">Terminal cleared. Click a command chip or type `help`.</p>
          )}
          {history.map((entry, idx) => (
            <div key={`${entry.cmd}-${idx}`} className="space-y-1">
              <div className="flex items-center gap-2 text-blue-400">
                <span className="text-emerald-400">$</span>
                <span>{entry.cmd}</span>
              </div>
              <div className="space-y-0.5 pl-4 text-slate-300">
                {entry.lines.map((line, i) => (
                  <p key={i} className="leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}

          <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1 border-t border-white/[0.06]">
            <span className="text-emerald-400">$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type 'stack', 'clubs', 'focus', or 'clear'..."
              aria-label="Interactive terminal command input"
              className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Run command"
              className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[11px] text-slate-300 hover:bg-blue-500/30"
            >
              <span>Run</span>
              <CornerDownLeft className="h-3 w-3" />
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
