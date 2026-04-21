'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Mail, MapPin, ArrowUpRight } from 'lucide-react';

const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alessiomarcelli/' },
  { label: 'Instagram', href: 'https://www.instagram.com/alessiomarcelli_/' },
];

function FloatingInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  required,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`absolute left-4 pointer-events-none transition-all duration-200 ${
          lifted ? 'top-2 text-[10px] text-white/40' : 'top-1/2 -translate-y-1/2 text-sm text-white/35'
        }`}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full pt-6 pb-2 px-4 rounded-xl bg-white/5 border text-white text-sm outline-none transition-all duration-200 ${
          focused ? 'border-white/30 bg-white/8' : 'border-white/10'
        }`}
      />
    </div>
  );
}

function FloatingTextarea({
  id,
  label,
  value,
  onChange,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`absolute left-4 pointer-events-none transition-all duration-200 ${
          lifted ? 'top-2 text-[10px] text-white/40' : 'top-4 text-sm text-white/35'
        }`}
      >
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        required={required}
        rows={5}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full pt-7 pb-3 px-4 rounded-xl bg-white/5 border text-white text-sm outline-none resize-none transition-all duration-200 ${
          focused ? 'border-white/30 bg-white/8' : 'border-white/10'
        }`}
      />
    </div>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true, margin: '-60px' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    setSent(true);
  };

  return (
    <section id="contatti" className="relative w-full py-28 px-6 lg:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

        {/* left — info */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-white/40 text-sm font-medium tracking-widest uppercase mb-3">Contatti</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Iniziamo a<br />lavorare insieme
          </h2>
          <p className="text-white/50 text-base leading-relaxed mb-12 max-w-sm">
            Hai un progetto in mente? Scrivimi — rispondo entro 24 ore e il primo confronto è sempre gratuito.
          </p>

          <div className="space-y-4 mb-12">
            <a
              href="mailto:alessio.marcelli@si-net.it"
              className="flex items-center gap-3 text-white/55 hover:text-white transition-colors duration-200 group"
            >
              <div className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30 transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <span className="text-sm">alessio.marcelli@si-net.it</span>
            </a>
            <div className="flex items-center gap-3 text-white/55">
              <div className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="text-sm">Italia — disponibile da remoto</span>
            </div>
          </div>

          <div className="flex gap-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-white/35 hover:text-white border border-white/10 hover:border-white/30 rounded-full px-4 py-2 transition-all duration-200 group"
              >
                {l.label}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all duration-200" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* right — glass form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8"
        >
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center h-full min-h-[360px] text-center gap-4"
            >
              <div className="w-14 h-14 rounded-full border border-white/20 bg-white/5 flex items-center justify-center mb-2">
                <Send className="w-6 h-6 text-white/70" />
              </div>
              <h3 className="text-xl font-bold text-white">Messaggio inviato!</h3>
              <p className="text-white/50 text-sm max-w-xs">
                Grazie per avermi scritto. Ti rispondo entro 24 ore.
              </p>
              <button
                onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }}
                className="mt-4 text-xs text-white/35 hover:text-white border border-white/10 hover:border-white/30 rounded-full px-5 py-2 transition-all duration-200"
              >
                Invia un altro messaggio
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FloatingInput
                  id="name"
                  label="Nome"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  required
                />
                <FloatingInput
                  id="email"
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  required
                />
              </div>

              <FloatingTextarea
                id="message"
                label="Raccontami il tuo progetto"
                value={form.message}
                onChange={(v) => setForm({ ...form, message: v })}
                required
              />

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-2 w-full flex items-center justify-center gap-2 rounded-xl bg-white text-black text-sm font-semibold py-3.5 transition-opacity disabled:opacity-60"
              >
                {sending ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full"
                    />
                    Invio in corso…
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Invia messaggio
                  </>
                )}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
