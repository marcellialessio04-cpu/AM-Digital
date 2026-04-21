import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Chi sono',
  description: 'Alessio Marcelli — designer e sviluppatore web. Scopri il mio percorso, le mie competenze e come posso aiutarti a realizzare il tuo progetto digitale.',
  alternates: { canonical: 'https://amdigital.it/about' },
};

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-32 text-white/80">
      <p className="text-white/40 text-sm font-medium tracking-widest uppercase mb-4">Chi sono</p>
      <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-8">
        Alessio Marcelli
      </h1>
      <p className="text-xl text-white/60 leading-relaxed mb-16 max-w-2xl">
        Designer e sviluppatore web con sede in Italia. Trasformo idee in esperienze digitali
        memorabili — dall&apos;identità visiva al prodotto lanciato.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Cosa faccio</h2>
          <ul className="space-y-3 text-sm text-white/60 leading-relaxed">
            <li>Web development con React, Next.js e TypeScript</li>
            <li>UI/UX design e prototipazione interattiva</li>
            <li>Branding e identità visiva</li>
            <li>Product design end-to-end</li>
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Come lavoro</h2>
          <p className="text-sm text-white/60 leading-relaxed">
            Lavoro prevalentemente in autonomia su progetti di piccole e medie dimensioni,
            collaborando con una rete di professionisti fidati per progetti più complessi.
            Il primo confronto è sempre gratuito.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 pt-12">
        <p className="text-white/40 text-sm mb-2">Contatti</p>
        <a
          href="mailto:alessio.marcelli@si-net.it"
          className="text-lg text-white hover:text-white/70 transition-colors duration-200"
        >
          alessio.marcelli@si-net.it
        </a>
      </div>
    </main>
  );
}
