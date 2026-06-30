import { motion } from 'framer-motion';
import { brand } from '../data/content';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-max grid items-center gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[32px] border border-white/10"
        >
          <img
            src="/images/about-studio.jpg"
            alt="PixelCraft Studio workspace"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 glass rounded-2xl p-4">
            <div className="text-sm text-slate-300">Led by</div>
            <div className="font-display text-lg font-semibold">{brand.founder}</div>
            <div className="text-sm text-slate-400">Founder · Project Manager: {brand.pm}</div>
          </div>
        </motion.div>

        <div>
          <SectionHeading
            align="left"
            eyebrow="About"
            title="Crafted in Lucknow. Built for brands that want to look world-class."
            subtitle=""
          />
          <div className="-mt-8 space-y-4 text-slate-300 leading-relaxed">
            <p>
              PixelCraft Studio was founded with a simple belief: local businesses deserve digital
              experiences that feel as premium as the best agencies in the world. We blend strategy,
              design and modern technology to help brands grow online with confidence.
            </p>
            <p>
              From Airforce Road in Bakshi Ka Talab, Lucknow — near Genius Library — our team partners
              with restaurants, hotels, salons, startups and service businesses to create websites,
              identities, presentations and immersive visuals that convert attention into trust.
            </p>
            <p>
              Under the leadership of <strong className="text-white">{brand.founder}</strong> and project
              coordination by <strong className="text-white">{brand.pm}</strong>, every engagement is
              guided by clarity, craft and a relentless focus on outcomes.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {['Strategy-first design', 'Conversion mindset', 'Local understanding', 'Global aesthetics'].map((item) => (
              <div key={item} className="glass rounded-2xl px-4 py-3 text-sm">{item}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}