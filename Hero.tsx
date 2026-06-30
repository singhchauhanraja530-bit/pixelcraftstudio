import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Phone, Send, User } from 'lucide-react';
import { brand } from '../data/content';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something remarkable"
          subtitle="Book a free consultation and tell us about your business goals."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="glass rounded-[28px] p-6">
              <div className="flex items-start gap-3">
                <User className="mt-1 text-violet-300" size={18} />
                <div>
                  <div className="text-sm text-slate-400">Founder</div>
                  <div className="font-semibold">{brand.founder}</div>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-3">
                <User className="mt-1 text-cyan-300" size={18} />
                <div>
                  <div className="text-sm text-slate-400">Project Manager</div>
                  <div className="font-semibold">{brand.pm}</div>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-3">
                <MapPin className="mt-1 text-violet-300" size={18} />
                <div>
                  <div className="text-sm text-slate-400">Studio Address</div>
                  {brand.addressLines.map((line) => (
                    <div key={line} className="font-medium text-slate-200">{line}</div>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex items-start gap-3">
                <Phone className="mt-1 text-cyan-300" size={18} />
                <div>
                  <div className="text-sm text-slate-400">Phone</div>
                  <a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="font-medium hover:text-cyan-300">
                    {brand.phone}
                  </a>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-3">
                <Mail className="mt-1 text-violet-300" size={18} />
                <div>
                  <div className="text-sm text-slate-400">Email</div>
                  <a href={`mailto:${brand.email}`} className="font-medium hover:text-cyan-300">
                    {brand.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-white/10">
              <div className="relative flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-violet-950/60 via-slate-900 to-cyan-950/40">
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                <div className="relative z-10 text-center">
                  <MapPin className="mx-auto mb-3 text-cyan-300" />
                  <div className="font-display text-lg font-semibold">Google Maps</div>
                  <div className="section-muted mt-1 text-sm text-slate-400">Bakshi Ka Talab, Lucknow</div>
                  <a
                    href="https://maps.google.com/?q=Airforce+Road+Bakshi+Ka+Talab+Lucknow"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary mt-4 !px-4 !py-2 text-sm"
                  >
                    Open in Maps
                  </a>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${brand.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary w-full"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
          </motion.div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-[28px] p-6 md:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-2 block text-slate-400">Name</span>
                <input required name="name" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-violet-400/50" placeholder="Your name" />
              </label>
              <label className="block text-sm">
                <span className="mb-2 block text-slate-400">Email</span>
                <input required type="email" name="email" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-violet-400/50" placeholder="you@business.com" />
              </label>
            </div>
            <label className="mt-4 block text-sm">
              <span className="mb-2 block text-slate-400">Phone</span>
              <input name="phone" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-violet-400/50" placeholder="+91 ..." />
            </label>
            <label className="mt-4 block text-sm">
              <span className="mb-2 block text-slate-400">Project Details</span>
              <textarea required name="message" rows={5} className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-violet-400/50" placeholder="Tell us about your goals..." />
            </label>
            <button type="submit" className="btn-primary mt-6 w-full">
              <Send size={16} />
              {sent ? 'Message Sent — We will reach out soon' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}