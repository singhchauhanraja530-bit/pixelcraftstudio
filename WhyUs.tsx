import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { reviews, stats } from '../data/content';
import SectionHeading from './SectionHeading';

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const total = 48;
    const tick = () => {
      frame += 1;
      const progress = Math.min(frame / total, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="section-pad relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="Client Reviews"
          title="Trusted by businesses that care about quality"
          subtitle="Real feedback from founders and teams who partnered with PixelCraft Studio."
        />

        <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-3xl p-5 text-center"
            >
              <div className="font-display text-3xl font-semibold gradient-text md:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="section-muted mt-2 text-sm text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {reviews.map((review, i) => (
            <motion.article
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="card-hover glass relative overflow-hidden rounded-[28px] p-6 md:p-8"
            >
              <Quote className="absolute right-6 top-6 text-violet-400/20" size={42} />
              <div className="mb-4 flex gap-1 text-amber-300">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star key={idx} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-base leading-relaxed text-slate-200 md:text-lg">“{review.quote}”</p>
              <div className="mt-6">
                <div className="font-semibold">{review.name}</div>
                <div className="section-muted text-sm text-slate-400">{review.role}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}