'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Scoperta',
    desc: 'Ascolto le tue esigenze, analizzo il contesto di mercato e definisco insieme a te gli obiettivi concreti del progetto.',
    icon: '◎',
  },
  {
    num: '02',
    title: 'Strategia',
    desc: 'Progetto l\'architettura, scelgo le tecnologie più adatte e traccio una roadmap chiara con milestone misurabili.',
    icon: '◈',
  },
  {
    num: '03',
    title: 'Design',
    desc: 'Creo wireframe e prototipo interattivo, poi sviluppo il visual design coerente con il brand e ottimizzato per la conversione.',
    icon: '◇',
  },
  {
    num: '04',
    title: 'Sviluppo',
    desc: 'Scrivo codice pulito, performante e accessibile. Deploy continuo con anteprima a ogni iterazione.',
    icon: '◆',
  },
  {
    num: '05',
    title: 'Lancio & Crescita',
    desc: 'Rilascio in produzione, monitoring attivo, ottimizzazione SEO e supporto continuativo per far crescere il progetto.',
    icon: '◉',
  },
];

function TimelineStep({
  step,
  index,
}: {
  step: (typeof steps)[number];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex items-center justify-center w-full">
      {/* dot on the center line */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 hidden lg:flex items-center justify-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="w-4 h-4 rounded-full bg-white/60 border-2 border-white ring-4 ring-white/10"
        />
      </div>

      {/* card — alternates left/right on desktop, always full-width on mobile */}
      <div className={`w-full lg:w-[calc(50%-2rem)] ${isLeft ? 'lg:mr-auto lg:pr-8' : 'lg:ml-auto lg:pl-8'}`}>
        <motion.div
          initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 20 }}
          animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="group relative rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md p-6 hover:border-white/30 hover:bg-white/10 transition-all duration-300"
        >
          {/* number watermark */}
          <span className="absolute top-4 right-5 text-6xl font-black text-white/[0.06] select-none leading-none">
            {step.num}
          </span>

          {/* icon */}
          <span className="text-2xl text-white/50 mb-3 block">{step.icon}</span>

          <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
          <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>

          {/* subtle bottom accent line on hover */}
          <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>
      </div>
    </div>
  );
}

export function HowIWork() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-60px' });

  return (
    <section id="come-lavoro" className="relative w-full py-28 px-4">
      {/* section header */}
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={titleInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-20"
      >
        <p className="text-white/40 text-sm font-medium tracking-widest uppercase mb-3">
          Processo
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Come lavoro
        </h2>
        <p className="text-white/50 mt-4 max-w-md mx-auto text-base">
          Ogni progetto segue un percorso strutturato per garantire qualità,
          trasparenza e risultati misurabili.
        </p>
      </motion.div>

      {/* timeline */}
      <div className="relative max-w-4xl mx-auto">
        {/* vertical center line — desktop only */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent hidden lg:block" />

        <div className="flex flex-col gap-12">
          {steps.map((step, i) => (
            <TimelineStep key={step.num} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
