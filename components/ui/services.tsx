'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, ArrowUpRight, Code2, Palette, Sparkles, Layers, Globe, Pen, Star, Layout, Smartphone, Film, BookOpen, Package } from 'lucide-react';
import { GallerySelector, type GalleryItem } from '@/components/ui/gallery-selector';

interface Service {
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
  overlayImage: string;
  span?: 'wide' | 'narrow';
  gallery: GalleryItem[];
}

const services: Service[] = [
  {
    title: 'Web Development',
    subtitle: 'Siti e app che performano',
    description:
      'Sviluppo interfacce web moderne, veloci e accessibili usando React, Next.js e le ultime tecnologie front-end. Ogni riga di codice è ottimizzata per performance, SEO e manutenibilità.',
    deliverables: ['Next.js / React', 'Performance & Core Web Vitals', 'Responsive Design', 'SEO tecnico'],
    image: 'https://framerusercontent.com/images/PGqhbyNizzg0WF0Ff8Ct1xJCz4.png?scale-down-to=512',
    overlayImage: 'https://framerusercontent.com/images/R8KAWJ8XJ7xyTu7ucAu7MwYY.png?scale-down-to=512',
    span: 'wide',
    gallery: [
      { title: 'Landing page', description: 'Alta conversione', image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80', icon: <Globe className="w-3.5 h-3.5" /> },
      { title: 'Web App', description: 'React & Next.js', image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80', icon: <Code2 className="w-3.5 h-3.5" /> },
      { title: 'Mobile first', description: 'Responsive design', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80', icon: <Smartphone className="w-3.5 h-3.5" /> },
      { title: 'Performance', description: 'Core Web Vitals', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80', icon: <Layers className="w-3.5 h-3.5" /> },
    ],
  },
  {
    title: 'Creative Design',
    subtitle: 'Visual che raccontano storie',
    description:
      "Progetto interfacce digitali che bilanciano estetica e usabilità. Dal wireframe al prototipo interattivo, ogni schermata è pensata per guidare l'utente verso l'azione giusta.",
    deliverables: ['UI / UX Design', 'Prototipo interattivo', 'Design System', 'Animazioni UI'],
    image: 'https://framerusercontent.com/images/icQGsV71x2rSlISc1VdMnw1qP0.png?scale-down-to=512',
    overlayImage: 'https://framerusercontent.com/images/lXJpgpSzhcdgjAHyzQ8gL6xZio.png?scale-down-to=512',
    span: 'narrow',
    gallery: [
      { title: 'UI Design', description: 'Interfacce moderne', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80', icon: <Palette className="w-3.5 h-3.5" /> },
      { title: 'Prototipo', description: 'Interattivo & testabile', image: 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=800&q=80', icon: <Pen className="w-3.5 h-3.5" /> },
      { title: 'Motion', description: 'Animazioni UI', image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800&q=80', icon: <Film className="w-3.5 h-3.5" /> },
      { title: 'Design System', description: 'Componenti scalabili', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80', icon: <Layers className="w-3.5 h-3.5" /> },
    ],
  },
  {
    title: 'Branding',
    subtitle: 'Identità che rimane in mente',
    description:
      'Costruisco identità visive coerenti e memorabili: logo, palette colori, tipografia e linee guida per garantire consistenza su ogni canale, digitale e fisico.',
    deliverables: ['Logo & identità visiva', 'Brand guidelines', 'Palette & tipografia', 'Applicazioni brand'],
    image: 'https://framerusercontent.com/images/fDuEIn62K1IFn5Ej7fSyTMA71og.png?scale-down-to=512',
    overlayImage: 'https://framerusercontent.com/images/swGfymsPbpYnmJh0xWYUDsjYEVw.png?scale-down-to=512',
    span: 'narrow',
    gallery: [
      { title: 'Logo design', description: 'Identità memorabile', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80', icon: <Star className="w-3.5 h-3.5" /> },
      { title: 'Brand book', description: 'Linee guida complete', image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80', icon: <BookOpen className="w-3.5 h-3.5" /> },
      { title: 'Palette', description: 'Colori e tipografia', image: 'https://images.unsplash.com/photo-1561043433-aaf687c4cf04?w=800&q=80', icon: <Palette className="w-3.5 h-3.5" /> },
      { title: 'Applicazioni', description: 'Print & digital', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80', icon: <Sparkles className="w-3.5 h-3.5" /> },
    ],
  },
  {
    title: 'Product Design',
    subtitle: 'Prodotti digitali end-to-end',
    description:
      "Dall'idea al prodotto lanciato: ricerca utente, architettura dell'informazione, design e validazione. Lavoro a stretto contatto con il team di sviluppo per consegnare un prodotto reale.",
    deliverables: ['User research', 'Architettura info', 'MVP design', 'Handoff sviluppo'],
    image: 'https://framerusercontent.com/images/fTivRAMCNvUFDAp9M0oddRMjk.png?scale-down-to=512',
    overlayImage: 'https://framerusercontent.com/images/ykQMkxdWQtCI1O7dEHnQs9vQmME.png?scale-down-to=512',
    span: 'wide',
    gallery: [
      { title: 'User research', description: 'Interviste & test', image: 'https://images.unsplash.com/photo-1531498860502-7c67cf519b9e?w=800&q=80', icon: <Layout className="w-3.5 h-3.5" /> },
      { title: 'Wireframe', description: 'Architettura info', image: 'https://images.unsplash.com/photo-1581291518857-4d27a516c78a?w=800&q=80', icon: <Layers className="w-3.5 h-3.5" /> },
      { title: 'MVP', description: 'Pronto al lancio', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80', icon: <Package className="w-3.5 h-3.5" /> },
      { title: 'Handoff', description: 'Dev-ready assets', image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80', icon: <Code2 className="w-3.5 h-3.5" /> },
    ],
  },
];

function ServiceCard({ service, onClick, index }: { service: Service; onClick: () => void; index: number }) {
  const isWide = service.span === 'wide';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      onClick={onClick}
      className={`
        group relative cursor-pointer overflow-hidden rounded-3xl
        border border-white/10 bg-white/5 backdrop-blur-sm
        hover:border-white/25 hover:bg-white/8
        transition-colors duration-300
        ${isWide ? 'lg:col-span-2' : 'lg:col-span-1'}
        flex flex-col justify-between p-8
        min-h-[360px] lg:min-h-[420px]
      `}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-white/35 text-xs font-medium tracking-widest uppercase mb-1">
            {String(index + 1).padStart(2, '0')}
          </p>
          <h3 className="text-2xl lg:text-3xl font-bold text-white">{service.title}</h3>
          <p className="text-white/45 text-sm mt-1">{service.subtitle}</p>
        </div>
        <motion.div
          className="flex-shrink-0 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/40 group-hover:border-white/40 group-hover:text-white transition-all duration-300"
          whileHover={{ rotate: 45 }}
        >
          <ArrowUpRight className="w-4 h-4" />
        </motion.div>
      </div>

      <div className="relative flex items-center justify-center flex-1 my-6">
        <Image
          src={service.image}
          alt={service.title}
          width={256}
          height={256}
          className={`absolute h-auto rounded-2xl shadow-xl -rotate-6 transition-all duration-500 ease-out group-hover:-rotate-[11deg] group-hover:scale-105 ${isWide ? 'w-52 lg:w-64' : 'w-44 lg:w-52'}`}
        />
        <Image
          src={service.overlayImage}
          alt={`${service.title} preview`}
          width={256}
          height={256}
          className={`absolute h-auto rounded-2xl shadow-2xl rotate-3 transition-all duration-500 ease-out group-hover:rotate-[6deg] group-hover:scale-105 ${isWide ? 'w-52 lg:w-64' : 'w-44 lg:w-52'}`}
        />
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {service.deliverables.map((d) => (
          <span key={d} className="text-xs px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-white/40">
            {d}
          </span>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl bg-gradient-to-br from-white/5 via-transparent to-transparent" />
    </motion.div>
  );
}

function ServiceModal({ service, onClose }: { service: Service; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-[75vw] h-[75vh] rounded-3xl border border-white/15 bg-black/60 backdrop-blur-2xl shadow-2xl flex flex-col lg:flex-row overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 text-white/40 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* left — gallery, fills height */}
        <div className="lg:w-[58%] h-[40%] lg:h-full flex-shrink-0">
          <GallerySelector items={service.gallery} className="h-full rounded-none" />
        </div>

        {/* right — info, scrollable */}
        <div className="flex-1 overflow-y-auto p-8 flex flex-col justify-center">
          <p className="text-white/35 text-xs font-medium tracking-widest uppercase mb-4">
            {service.subtitle}
          </p>
          <h3 className="text-3xl font-bold text-white mb-4 leading-tight">{service.title}</h3>
          <p className="text-white/60 text-sm leading-relaxed mb-8">{service.description}</p>

          <div>
            <p className="text-white/30 text-xs uppercase tracking-widest mb-3">Deliverables</p>
            <div className="flex flex-wrap gap-2">
              {service.deliverables.map((d) => (
                <span key={d} className="text-xs px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-white/55">
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Services() {
  const [selected, setSelected] = useState<Service | null>(null);

  return (
    <section id="servizi" className="relative w-full py-28 px-6 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <p className="text-white/40 text-sm font-medium tracking-widest uppercase mb-3">Servizi</p>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Come posso<br />aiutarti
          </h2>
          <p className="text-white/45 max-w-xs text-sm leading-relaxed sm:text-right">
            Clicca su un servizio per scoprire cosa posso fare per il tuo progetto.
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {services.map((service, i) => (
          <ServiceCard key={service.title} service={service} index={i} onClick={() => setSelected(service)} />
        ))}
      </div>

      <AnimatePresence>
        {selected && <ServiceModal service={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
