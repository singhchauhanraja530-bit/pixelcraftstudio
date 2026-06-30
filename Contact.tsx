import { motion } from 'framer-motion';

export default function Loader({ onDone }: { onDone: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07070f]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      onAnimationComplete={() => {
        // handled by parent timeout as well
      }}
    >
      <div className="text-center">
        <motion.div
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5"
          animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="font-display text-2xl font-bold gradient-text">P</span>
        </motion.div>
        <motion.p
          className="font-display text-sm tracking-[0.3em] uppercase text-slate-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          PixelCraft
        </motion.p>
        <motion.div
          className="mx-auto mt-6 h-[2px] w-40 overflow-hidden rounded-full bg-white/10"
          onAnimationComplete={onDone}
        >
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-violet-500 to-cyan-400"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={onDone}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}