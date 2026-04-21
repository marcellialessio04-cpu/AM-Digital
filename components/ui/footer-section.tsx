'use client';

import type { ComponentProps, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface FooterLink {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface FooterSection {
  label: string;
  links: FooterLink[];
}

const footerLinks: FooterSection[] = [
  {
    label: 'Pagine',
    links: [
      { title: 'Come lavoro', href: '#come-lavoro' },
      { title: 'Servizi', href: '#servizi' },
      { title: 'FAQ', href: '#faq' },
      { title: 'Contatti', href: '#contatti' },
    ],
  },
  {
    label: 'Servizi',
    links: [
      { title: 'Web Development', href: '#servizi' },
      { title: 'Creative Design', href: '#servizi' },
      { title: 'Branding', href: '#servizi' },
      { title: 'Product Design', href: '#servizi' },
    ],
  },
  {
    label: 'Legal',
    links: [
      { title: 'Privacy Policy', href: '/privacy' },
      { title: 'Cookie Policy', href: '/cookie' },
      { title: 'Termini di servizio', href: '/termini' },
    ],
  },
  {
    label: 'Social',
    links: [
      { title: 'LinkedIn', href: 'https://www.linkedin.com/in/alessiomarcelli/' },
      { title: 'Instagram', href: 'https://www.instagram.com/alessiomarcelli_/' },
    ],
  },
];

type ViewAnimationProps = {
  delay?: number;
  className?: ComponentProps<typeof motion.div>['className'];
  children: ReactNode;
};

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) return <>{children}</>;

  return (
    <motion.div
      initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
      whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Footer() {
  return (
    <footer className="relative w-full border-t border-white/10 px-6 lg:px-10 py-16">
      {/* top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-1/3 bg-white/20 blur-sm rounded-full" />

      <div className="max-w-6xl mx-auto grid gap-12 xl:grid-cols-3 xl:gap-8">

        {/* brand col */}
        <AnimatedContainer className="space-y-5">
          <p className="text-xl font-bold text-white tracking-tight">AM Digital</p>
          <p className="text-white/40 text-sm leading-relaxed max-w-xs">
            Studio creativo specializzato in design digitale, sviluppo web e identità di marca.
            Trasformo idee in esperienze digitali memorabili.
          </p>
          <p className="text-white/25 text-xs pt-2">
            © {new Date().getFullYear()} AM Digital — Tutti i diritti riservati.
          </p>
        </AnimatedContainer>

        {/* links grid */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 xl:col-span-2 xl:mt-0">
          {footerLinks.map((section, index) => (
            <AnimatedContainer key={section.label} delay={0.1 + index * 0.08}>
              <div>
                <h3 className="text-[11px] font-semibold text-white/35 tracking-widest uppercase mb-4">
                  {section.label}
                </h3>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.title}>
                      <a
                        href={link.href}
                        target={section.label === 'Social' ? '_blank' : undefined}
                        rel={section.label === 'Social' ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1 text-sm text-white/45 hover:text-white transition-colors duration-200 group"
                      >
                        {link.title}
                        {section.label === 'Social' && (
                          <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </div>
    </footer>
  );
}
