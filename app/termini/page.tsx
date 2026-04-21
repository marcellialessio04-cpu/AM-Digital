import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Termini di Servizio',
  description: 'Termini e condizioni di utilizzo di AM Digital.',
  robots: { index: false, follow: false },
};

export default function TerminiPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-32 text-white/80">
      <h1 className="text-4xl font-bold text-white mb-8">Termini di Servizio</h1>
      <p className="text-white/40 text-sm mb-12">Ultimo aggiornamento: aprile 2025</p>

      <section className="space-y-8 text-sm leading-relaxed">
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">1. Accettazione</h2>
          <p>
            Utilizzando il sito amdigital.it accetti i presenti termini di servizio.
            Se non sei d&apos;accordo con questi termini, ti chiediamo di non utilizzare il sito.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">2. Proprietà intellettuale</h2>
          <p>
            Tutti i contenuti presenti su questo sito — testi, immagini, grafica, codice —
            sono di proprietà di AM Digital / Alessio Marcelli e sono protetti dalle leggi
            sul diritto d&apos;autore. È vietata la riproduzione senza autorizzazione scritta.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">3. Limitazione di responsabilità</h2>
          <p>
            AM Digital non si assume responsabilità per danni diretti o indiretti derivanti
            dall&apos;utilizzo o dall&apos;impossibilità di utilizzo del sito. Il sito viene fornito
            &quot;così com&apos;è&quot; senza garanzie di alcun tipo.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">4. Link esterni</h2>
          <p>
            Il sito può contenere link a siti di terze parti. AM Digital non è responsabile
            del contenuto, delle politiche sulla privacy o delle pratiche di tali siti.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">5. Legge applicabile</h2>
          <p>
            I presenti termini sono regolati dalla legge italiana. Per qualsiasi controversia
            è competente il Foro di Roma.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">6. Contatti</h2>
          <p>
            Per domande sui termini di servizio scrivi a{' '}
            <a href="mailto:alessio.marcelli@si-net.it" className="text-white hover:underline">
              alessio.marcelli@si-net.it
            </a>.
          </p>
        </div>
      </section>
    </main>
  );
}
