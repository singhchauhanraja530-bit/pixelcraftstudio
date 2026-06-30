import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { portfolio } from '../data/content';
import SectionHeading from './SectionHeading';

const filters = ['All', 'Websites', 'Hospitality', 'Restaurants', 'Branding', '3D', 'Dashboards', 'Presentations'];

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState<(typeof portfolio)[number] | null>(null);

  const items = useMemo(
    () => (active === 'All' ? portfolio : portfolio.filter((p) => p.category === active)),
    [active],
  );

  return (
    <section id="portfolio" className="section-pad relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="Portfolio"
          title="Work that looks expensive and performs even better"
          subtitle="A curated showcase of premium digital experiences built for ambitious businesses."
        />

        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition ${
                active === f
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/20'
                  : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.button
                layout
                key={item.id}
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                onClick={() => setSelected(item)}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 text-left"
              >
                <div className="aspect-[16/11] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="mb-2 text-xs uppercase tracking-[0.18em] text-cyan-300">{item.category}</div>
                  <h3 className="font-display text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-300">{item.summary}</p>
                </div>
                <div className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/40 p-2 opacity-0 backdrop-blur transition group-hover:opacity-100">
                  <ExternalLink size={16} />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[28px]"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src={selected.image} alt={selected.title} className="h-full w-full object-cover" />
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelected(null)}
                  className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/50 p-2 backdrop-blur"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 md:p-8">
                <div className="text-xs uppercase tracking-[0.18em] text-cyan-300">{selected.category}</div>
                <h3 className="font-display mt-2 text-3xl font-semibold">{selected.title}</h3>
                <p className="section-muted mt-3 max-w-2xl text-slate-300">{selected.summary}</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs text-slate-500">Client</div>
                    <div className="mt-1 font-medium">{selected.client}</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs text-slate-500">Year</div>
                    <div className="mt-1 font-medium">{selected.year}</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs text-slate-500">Tags</div>
                    <div className="mt-1 font-medium">{selected.tags.join(' · ')}</div>
                  </div>
                </div>
                <a href="#contact" onClick={() => setSelected(null)} className="btn-primary mt-8">
                  Start a Similar Project
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}