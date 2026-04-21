'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Plus } from 'lucide-react';

const faqs = [
  {
    q: 'Quanto costa un progetto?',
    a: 'Ogni progetto è diverso, quindi non esiste un listino fisso. Dopo un primo confronto gratuito preparo un preventivo su misura in base a scope, complessità e tempistiche. I prezzi partono da €800 per landing page semplici fino a budget più ampi per prodotti digitali complessi.',
  },
  {
    q: 'Quanto tempo ci vuole per consegnare un sito?',
    a: 'Una landing page richiede in genere 1–2 settimane. Un sito istituzionale completo 3–5 settimane. Un prodotto digitale con design system e sviluppo front-end può richiedere 2–3 mesi. I tempi dipendono molto anche dalla velocità con cui mi vengono forniti contenuti e feedback.',
  },
  {
    q: 'Lavori da solo o con un team?',
    a: 'Lavoro principalmente in autonomia, ma per progetti più grandi collaboro con una rete di professionisti fidati — sviluppatori back-end, copywriter, motion designer — che coinvolgo quando il progetto lo richiede.',
  },
  {
    q: 'Posso richiedere modifiche dopo la consegna?',
    a: 'Sì. Ogni progetto include un periodo di revisioni concordato (di solito 2–4 settimane dopo il lancio). Dopodiché offro pacchetti di supporto continuativo mensile per chi vuole un punto di riferimento fisso.',
  },
  {
    q: 'Lavori anche con clienti fuori dall\'Italia?',
    a: 'Assolutamente sì. Lavoro da remoto con clienti in tutta Europa. Le riunioni si tengono via video call e tutta la documentazione è disponibile online. La lingua di lavoro può essere italiano o inglese.',
  },
  {
    q: 'Posso gestire il sito in autonomia dopo la consegna?',
    a: 'Dipende dalla soluzione scelta. Se optiamo per un CMS (es. Sanity, Contentful o simili), ti fornisco accesso e una guida per aggiornare contenuti senza toccare il codice. Se preferisci affidarti a me per gli aggiornamenti, c\'è un piano di manutenzione mensile.',
  },
];

function FaqItem({ item, index }: { item: typeof faqs[number]; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="border-b border-white/10 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-6 py-6 text-left group"
      >
        <span className="text-base font-medium text-white/85 group-hover:text-white transition-colors duration-200">
          {item.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="flex-shrink-0 w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-white/40 group-hover:border-white/35 group-hover:text-white/70 transition-colors duration-200"
        >
          <Plus className="w-3.5 h-3.5" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm text-white/50 leading-relaxed max-w-2xl">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Faq() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-60px' });

  return (
    <section id="faq" className="relative w-full py-28 px-6 lg:px-10">
      <div className="max-w-3xl mx-auto">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-white/40 text-sm font-medium tracking-widest uppercase mb-3">FAQ</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Domande frequenti</h2>
        </motion.div>

        <div className="border-t border-white/10">
          {faqs.map((item, i) => (
            <FaqItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
