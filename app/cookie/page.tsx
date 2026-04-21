import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Informativa sull\'uso dei cookie su AM Digital.',
  robots: { index: false, follow: false },
};

export default function CookiePage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-32 text-white/80">
      <h1 className="text-4xl font-bold text-white mb-8">Cookie Policy</h1>
      <p className="text-white/40 text-sm mb-12">Ultimo aggiornamento: aprile 2025</p>

      <section className="space-y-8 text-sm leading-relaxed">
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Cosa sono i cookie</h2>
          <p>
            I cookie sono piccoli file di testo salvati nel browser durante la navigazione.
            Vengono utilizzati per migliorare l&apos;esperienza utente e garantire il corretto
            funzionamento del sito.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Cookie tecnici</h2>
          <p>
            Questo sito utilizza esclusivamente cookie tecnici necessari al funzionamento
            (es. preferenze di sessione). Non è richiesto il consenso per questi cookie
            in quanto strettamente necessari all&apos;erogazione del servizio.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Cookie di terze parti</h2>
          <p>
            Attualmente non utilizziamo cookie di analisi o profilazione di terze parti.
            Qualora in futuro venissero introdotti, questa pagina verrà aggiornata e
            verrà richiesto il consenso appropriato.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Gestione dei cookie</h2>
          <p>
            Puoi controllare e/o cancellare i cookie tramite le impostazioni del tuo browser.
            La disabilitazione dei cookie tecnici potrebbe compromettere il corretto funzionamento
            del sito.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Contatti</h2>
          <p>
            Per qualsiasi domanda relativa ai cookie scrivi a{' '}
            <a href="mailto:alessio.marcelli@si-net.it" className="text-white hover:underline">
              alessio.marcelli@si-net.it
            </a>.
          </p>
        </div>
      </section>
    </main>
  );
}
