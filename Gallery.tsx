import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { brand } from '../data/content';

export default function FloatingActions({ showTop }: { showTop: boolean }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="rounded-full border border-white/15 bg-white/10 p-3 shadow-xl backdrop-blur transition hover:bg-white/20"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={`tel:${brand.phone.replace(/\s/g, '')}`}
        aria-label="Call PixelCraft Studio"
        className="rounded-full border border-white/15 bg-slate-900/80 p-3 text-cyan-300 shadow-xl backdrop-blur transition hover:scale-105"
      >
        <Phone size={18} />
      </a>

      <a
        href={`https://wa.me/${brand.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp PixelCraft Studio"
        className="rounded-full bg-gradient-to-br from-emerald-500 to-green-600 p-3 text-white shadow-xl shadow-emerald-500/30 transition hover:scale-105"
      >
        <MessageCircle size={18} />
      </a>
    </div>
  );
}