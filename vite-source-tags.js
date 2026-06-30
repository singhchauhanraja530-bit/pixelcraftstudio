import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { gallery } from '../data/content';
import SectionHeading from './SectionHeading';

const categories = ['All', ...Array.from(new Set(gallery.map((g) => g.category)))];

export default function Gallery() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [lightbox, setLightbox] = useState<(typeof gallery)[number] | null>(null);

  const items = useMemo(() => {
    return gallery.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesQuery =
        !query.trim() ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <section id="gallery" className="section-pad relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="Gallery"
          title="A living archive of crafted visuals"
          subtitle="Masonry gallery with filtering, search and fullscreen lightbox — easy to expand with future images."
        />

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition ${
                  category === c
                    ? 'bg-white text-slate-900'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="glass flex min-w-[240px] items-center gap-2 rounded-full px-4 py-2.5">
            <Search size={16} className="text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search gallery..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
              aria-label="Search gallery images"
            />
          </label>
        </div>

        <div className="masonry">
          {items.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => setLightbox(item)}
              className={`masonry-item group relative w-full overflow-hidden rounded-3xl border border-white/10 ${item.height}`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-3 p-4 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                <div className="text-xs uppercase tracking-[0.16em] text-cyan-300">{item.category}</div>
                <div className="font-medium">{item.title}</div>
              </div>
            </motion.button>
          ))}
        </div>

        {items.length === 0 && (
          <p className="section-muted py-16 text-center text-slate-400">No images match your search.</p>
        )}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/10 p-2"
              onClick={() => setLightbox(null)}
            >
              <X size={18} />
            </button>
            <motion.img
              src={lightbox.src}
              alt={lightbox.title}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="max-h-[85vh] max-w-5xl rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}