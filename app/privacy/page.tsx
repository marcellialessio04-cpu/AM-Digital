import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Informativa sul trattamento dei dati personali di AM Digital.',
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-32 text-white/80">
      <h1 className="text-4xl font-bold text-white mb-8">Privacy Policy</h1>
      <p className="text-white/40 text-sm mb-12">Ultimo aggiornamento: aprile 2025</p>

      <section className="space-y-8 text-sm leading-relaxed">
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">1. Titolare del trattamento</h2>
          <p>
            AM Digital — Alessio Marcelli<br />
            Email: <a href="mailto:alessio.marcelli@si-net.it" className="text-white hover:underline">alessio.marcelli@si-net.it</a>
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">2. Dati raccolti</h2>
          <p>
            Tramite il modulo di contatto raccogliamo nome, indirizzo email e il messaggio inviato.
            Questi dati sono utilizzati esclusivamente per rispondere alla richiesta.
            Non vengono ceduti a terzi né utilizzati per finalità di marketing senza consenso esplicito.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">3. Cookie</h2>
          <p>
            Il sito utilizza esclusivamente cookie tecnici necessari al funzionamento. Non utilizziamo
            cookie di profilazione o di terze parti a scopo pubblicitario. Per maggiori dettagli
            consulta la nostra <a href="/cookie" className="text-white hover:underline">Cookie Policy</a>.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">4. Diritti dell&apos;interessato</h2>
          <p>
            Ai sensi del Regolamento (UE) 2016/679 (GDPR) hai il diritto di accedere ai tuoi dati,
            rettificarli, cancellarli o limitarne il trattamento. Per esercitare questi diritti scrivi a{' '}
            <a href="mailto:alessio.marcelli@si-net.it" className="text-white hover:underline">alessio.marcelli@si-net.it</a>.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">5. Base giuridica</h2>
          <p>
            Il trattamento dei dati avviene sulla base del legittimo interesse (rispondere alle richieste
            di contatto) o del consenso espresso dall&apos;utente.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">6. Conservazione</h2>
          <p>
            I dati sono conservati per il tempo strettamente necessario a gestire la richiesta e,
            in ogni caso, non oltre 24 mesi dalla ricezione.
          </p>
        </div>
      </section>
    </main>
  );
}
