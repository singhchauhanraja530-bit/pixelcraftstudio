import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { pricing } from '../data/content';
import SectionHeading from './SectionHeading';

export default function Pricing() {
  return (
    <section id="pricing" className="section-pad relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="Pricing"
          title="Transparent packages. Premium outcomes."
          subtitle="Choose a plan that matches your ambition — or talk to us for a tailored enterprise proposal."
        />

        <div className="grid gap-5 lg:grid-cols-4">
          {pricing.map((plan, i) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`card-hover relative overflow-hidden rounded-[28px] border p-6 ${
                plan.popular
                  ? 'border-violet-400/40 bg-gradient-to-b from-violet-500/15 to-cyan-400/5 shadow-2xl shadow-violet-500/10'
                  : 'glass'
              }`}
            >
              {plan.popular && (
                <div className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  Popular
                </div>
              )}
              <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
              <div className="mt-3 font-display text-3xl font-semibold">{plan.price}</div>
              <p className="section-muted mt-2 text-sm text-slate-400">{plan.desc}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="mt-0.5 rounded-full bg-cyan-400/15 p-1 text-cyan-300">
                      <Check size={12} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-8 w-full ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
              >
                Get Started
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}