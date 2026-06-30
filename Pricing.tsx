import { FormEvent, useState } from 'react';
import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { brand, navLinks } from '../data/content';

export default function Footer() {
  const [joined, setJoined] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setJoined(true);
  };

  return (
    <footer className="border-t border-white/10 pb-10 pt-16">
      <div className="container-max px-4 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 font-display text-lg font-bold">
                P
              </span>
              <div>
                <div className="font-display font-semibold">{brand.name}</div>
                <div className="text-xs text-slate-400">Premium Digital Agency</div>
              </div>
            </div>
            <p className="section-muted mt-4 text-sm leading-relaxed text-slate-400">
              {brand.tagline}
            </p>
          </div>

          <div>
            <div className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">Navigate</div>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-slate-300 transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">Studio</div>
            <div className="space-y-2 text-sm text-slate-300">
              <div>{brand.founder}</div>
              <div>PM: {brand.pm}</div>
              {brand.addressLines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">Newsletter</div>
            <p className="section-muted mb-4 text-sm text-slate-400">
              Insights on design, growth and digital craft — once a month.
            </p>
            <form onSubmit={onSubmit} className="flex gap-2">
              <input
                required
                type="email"
                placeholder="Email address"
                className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-violet-400/50"
              />
              <button type="submit" className="btn-primary !px-4 !py-2.5 text-sm">
                {joined ? 'Joined' : 'Join'}
              </button>
            </form>
            <div className="mt-5 flex gap-3">
              {[Instagram, Twitter, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#contact"
                  aria-label="Social link"
                  className="rounded-full border border-white/10 bg-white/5 p-2.5 transition hover:bg-white/10"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} {brand.name}. All rights reserved.</div>
          <div>Designed & developed with precision in Lucknow.</div>
        </div>
      </div>
    </footer>
  );
}