import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { services } from '../data/content';
import SectionHeading from './SectionHeading';

type IconName = keyof typeof Icons;

export default function Services() {
  return (
    <section id="services" className="section-pad relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="Services"
          title="Premium digital solutions for modern brands"
          subtitle="From websites and branding to 3D, AI and presentations — every service is crafted with agency-level precision."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = (Icons[service.icon as IconName] ?? Icons.Sparkles) as Icons.LucideIcon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: (index % 8) * 0.04, duration: 0.5 }}
                className="card-hover glass group relative overflow-hidden rounded-3xl p-5"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-500/10 blur-2xl transition group-hover:bg-cyan-400/15" />
                <div className="mb-4 inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-violet-300 transition group-hover:text-cyan-300">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-lg font-semibold tracking-tight">{service.title}</h3>
                <p className="section-muted mt-2 text-sm leading-relaxed text-slate-400">{service.desc}</p>
                <div className="mt-4 text-xs uppercase tracking-[0.16em] text-slate-500">{service.category}</div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}