import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader({ isLoading, onSkip }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05060A] text-slate-100"
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-6 px-6 text-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 shadow-[0_0_40px_rgba(59,130,246,0.25)]"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-gradient">
                Y
              </span>
              <span className="absolute -inset-1 rounded-2xl border border-cyan-400/20 animate-ping" />
            </motion.div>

            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-400">
                Initializing Neural Workspace
              </p>
              <div className="h-1 w-52 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.65, ease: 'easeInOut' }}
                  className="h-full w-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={onSkip}
              className="font-mono text-[11px] text-slate-500 transition-colors hover:text-slate-300"
            >
              Skip intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
