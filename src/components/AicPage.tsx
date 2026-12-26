import { ArrowRight, ExternalLink } from 'lucide-react';
import { AicLogo } from './AicLogo';
import {
  AIC_GLOSSARY_GROUPS,
  CONNECTED_PORTALS,
  INTEGRATED_GUARANTEE_REGISTER,
  RESEARCH_PHASES,
  SIX_PILLARS,
} from '../data/aicPageData';
import {
  SYNCHRONICITY_DESCRIPTION,
  SYNCHRONICITY_FORMULA,
  SYNCHRONICITY_LEVELS,
} from '../data/portalCatalogs';
import { SITE_IDENTITY } from '../data/siteContent';
import { CHRONO_ERA_BUCKETS, type EraId } from '../data/unifiedTimeline';

interface AicPageProps {
  onOpenEnciclopedia: (query?: string) => void;
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
}

export function AicPage({ onOpenEnciclopedia, onSelectPeriod }: AicPageProps) {
  return (
    <div className="mt-6 space-y-14">
      {/* Introduzione enti di tutela e titolo AIC */}
      <section aria-labelledby="aic-main-heading">
        <p className="text-[12.5px] font-bold uppercase tracking-[0.045em] text-aic-muted leading-[1.5]">
          Direzione Generale Archivi · Portale unico di accesso · 6 enti di tutela
        </p>
        <p className="mt-1 text-[13.5px] text-aic-ink leading-[1.6]">
          Tutela e registrazione presso gli enti:{' '}
          <strong className="font-semibold">
            1. MiC / MiBAC · 2. UIBM · 3. OPAC SBN · 4. CERN Zenodo · 5. Discoteca di
            Stato · 6. Museo MAXXI
          </strong>
        </p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <h2
              id="aic-main-heading"
              className="font-sans font-bold text-[28px] sm:text-[34px] text-aic-blue leading-tight"
            >
              AIC — Attività Intellettive Creative
            </h2>

            <div className="mt-5 space-y-4 text-[16.5px] sm:text-[17.5px] leading-[1.7] text-aic-body max-w-[66ch]">
              <p>
                <strong className="font-bold text-aic-ink">AIC</strong> è
                l&apos;acronimo di{' '}
                <strong className="font-bold text-aic-blue">
                  Attività Intellettive Creative
                </strong>
                , ideato e creato dal Dott. Luca Falace: i processi creativi usati
                sistematicamente come strumenti di indagine e verifica teorica, dal
                1997 ad oggi.
              </p>
              <p>
                Dal Sincronismo Creativo al Metodo AIC, fino alla Teoria del Campo
                Unificato AIC-EC-HZ e alla Legge{' '}
                <strong className="font-bold text-aic-ink">
                  {SYNCHRONICITY_FORMULA}
                </strong>
                : ogni nome e ogni acronimo di questa pagina è cliccabile e porta
                alle sue voci nell&apos;Enciclopedia AIC.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenEnciclopedia()}
                className="inline-flex items-center gap-1.5 bg-aic-blue text-white px-4 py-2.5 text-[14px] font-bold hover:bg-aic-navy transition-colors cursor-pointer"
              >
                Apri l&apos;Enciclopedia AIC
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenEnciclopedia('AIC')}
                className="inline-flex items-center gap-1.5 border border-aic-blue text-aic-blue px-4 py-2.5 text-[14px] font-bold hover:bg-aic-surface transition-colors cursor-pointer"
              >
                Cerca «AIC» nell&apos;Enciclopedia
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <aside className="lg:col-span-4 flex flex-col items-start lg:items-center">
            <AicLogo variant="hero" />
            <p className="mt-3 max-w-[228px] text-left lg:text-center font-sans font-bold text-[11px] leading-[1.4] tracking-[0.03em] text-aic-navy uppercase">
              {SITE_IDENTITY.logoOwnership}
            </p>
          </aside>
        </div>
      </section>

      {/* Le due Fondazioni */}
      <section
        aria-labelledby="due-fondazioni-title"
        className="pt-10 border-t border-aic-line"
      >
        <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
          Fondazione AIC costituita · Fondazione Falace progetto
        </p>
        <h2
          id="due-fondazioni-title"
          className="mt-1.5 font-sans font-bold text-[26px] sm:text-[32px] text-aic-ink leading-tight"
        >
          Le due Fondazioni
        </h2>
        <p className="mt-2.5 text-[16.5px] leading-[1.65] text-aic-body max-w-[70ch]">
          Due realtà distinte, mai da confondere: la{' '}
          <strong className="font-bold text-aic-ink">Fondazione AIC</strong>,
          costituita nel 2024, e il{' '}
          <strong className="font-bold text-aic-ink">
            Progetto Fondazione Falace delle Attività Intellettive Creative AIC
          </strong>
          , la nuova seconda Fondazione con il nome di famiglia, progetto futuro.
        </p>

        <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Fondazione AIC */}
          <article className="border border-aic-line rounded-lg bg-white p-6 sm:p-7 space-y-4">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                Costituita nel 2024 · Inaugurata il 24 ottobre 2024 a Villa Scipione,
                Napoli
              </p>
              <h3 className="mt-1.5 font-sans font-bold text-[23px] text-aic-blue">
                Fondazione AIC
              </h3>
            </div>
            <p className="text-[15.5px] leading-[1.68] text-aic-body">
              La Fondazione AIC nasce sulla base della formazione in arte e scienza
              del Dott. Luca Falace, grazie a Lucio Falace, la scienza, e a Paolo
              Falace, l&apos;arte, i Due Maestri di Famiglia, e in omaggio a loro,
              per incentivare e promuovere arte e scienza per gli altri: incentivare
              le arti e le scienze, promuovere e aiutare tutte le Attività
              Intellettive Creative, acronimo e significato AIC del Dott. Luca
              Falace. Come da atto e statuto della Fondazione AIC, promuovere la
              Teoria del Sincronismo Creativo attraverso il Metodo: il Metodo è AIC,
              attraverso le AIC Attività Intellettive Creative. Tutto blindato allo
              studio del Dott. Luca Falace, scritto in atto e statuto della
              Fondazione AIC: il Dott. Luca Falace è il creatore del Metodo AIC, il
              nome da cui prende la Fondazione.
            </p>
            <p className="text-[15px] leading-[1.65] text-aic-body">
              Creazione della Fondazione AIC di Luca Falace — progetto ideato,
              scritto e realizzato da Luca Falace. Genesi Fondazione AIC, Progetto
              Social Business 2005–2023: documentazione tutelata presso notaio, 494
              pagine PDF 2023. Rielaborazione del progetto Fondazione dei Beni
              Culturali: attività didattiche e formative artistiche e scientifiche,
              patrimonio culturale.
            </p>
            <p className="text-[14.5px] leading-[1.62] text-aic-muted pt-3 border-t border-aic-line">
              Materiale, allegati, social business, progetto, nome, logo e grafica,
              ruoli, organigramma, sito privato soci, Atto informativo per il Notaio:
              registrati 2005 O.L.A.F. e 2007 Ministero per i Beni Culturali,
              copyright 2005–2024. Scelta dei ruoli e degli organi decisa
              personalmente dal Dott. Luca Falace, ideatore e creatore, Presidente
              Onorario, supervisione, visione ed equilibrio. Estratti di atto
              notarile e statuto dal libro <em>Sincronismo Creativo</em> 2024,
              pagine 470–487.
            </p>
          </article>

          {/* Progetto Fondazione Falace */}
          <article className="border border-aic-line rounded-lg bg-aic-surface p-6 sm:p-7 space-y-4">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-navy">
                Progetto futuro · Nuova seconda Fondazione · Nome di famiglia
              </p>
              <h3 className="mt-1.5 font-sans font-bold text-[23px] text-aic-navy leading-snug">
                FF · Progetto Fondazione Falace delle Attività Intellettive Creative
                AIC
              </h3>
            </div>
            <p className="text-[15.5px] leading-[1.68] text-aic-body">
              La nuova Fondazione Falace, con il nome di famiglia, è un nuovo
              progetto sulla base identica della precedente Fondazione AIC: atto e
              statuto scritti dal Dott. Luca Falace, sua proprietà intellettuale
              registrata dal 2005 al 2026.
            </p>
            <p className="text-[15.5px] leading-[1.68] text-aic-body">
              In essa si valorizza inoltre il lavoro di scienza e invenzioni di Lucio
              Falace e la rivalutazione del patrimonio artistico culturale di Paolo
              Falace, con lo stesso obiettivo della precedente Fondazione: promuovere
              il Metodo AIC del Sincronismo Creativo.
            </p>
            <p className="text-[15px] leading-[1.65] text-aic-body">
              Protezione, validazione e promozione delle Attività Intellettive
              Creative AIC nel mondo: archivio storico familiare, opere, ricerca e
              diritti intellettuali del Dott. Luca Falace, con i portali di
              Rappresentanza e Archivio Storico e l&apos;Atlante del Patrimonio.
            </p>
            <p className="text-[14.5px] leading-[1.62] text-aic-muted pt-3 border-t border-aic-line">
              All&apos;interno: 50 pubblicazioni indicizzate, 3 brevetti industriali,
              41 invenzioni registrate e l&apos;archivio delle sperimentazioni e
              delle partecipazioni televisive storiche.
            </p>
          </article>
        </div>
      </section>

      {/* I 5 Portali Collegati */}
      <section
        aria-labelledby="portali-collegati-title"
        className="pt-10 border-t border-aic-line"
      >
        <h2
          id="portali-collegati-title"
          className="font-sans font-bold text-[24px] sm:text-[28px] text-aic-blue"
        >
          I 5 Portali Collegati
        </h2>
        <p className="mt-2 text-[15.5px] leading-[1.65] text-aic-muted max-w-[70ch]">
          Il disegno originario sin dall&apos;anno 2005: indice generale di accesso
          al patrimonio scientifico, filosofico e artistico delle Attività
          Intellettive Creative AIC.
        </p>

        <ol className="mt-5 divide-y divide-aic-line border-t border-b border-aic-line max-w-[920px]">
          {CONNECTED_PORTALS.map((portal) => (
            <li
              key={portal.num}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
            >
              <div className="sm:col-span-4 font-sans font-bold text-[16.5px] text-aic-ink">
                <span className="text-aic-blue tabular-nums mr-1.5">
                  {portal.num}.
                </span>
                {portal.title}
              </div>
              <div className="sm:col-span-8 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[15.5px] text-aic-body">
                  {portal.description}
                </span>
                {portal.url && (
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13.5px] font-bold text-aic-blue hover:underline shrink-0"
                  >
                    Apri portale
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Tutela del Patrimonio — I sei pilastri istituzionali */}
      <section
        aria-labelledby="sei-pilastri-title"
        className="pt-10 border-t border-aic-line"
      >
        <h2
          id="sei-pilastri-title"
          className="font-sans font-bold text-[24px] sm:text-[28px] text-aic-blue"
        >
          Tutela del Patrimonio delle Attività Intellettive Creative di Luca Falace
        </h2>
        <p className="mt-2 text-[15.5px] leading-[1.65] text-aic-body max-w-[70ch]">
          I quattro canali dell&apos;ingegno, strumento di verifica scientifica: i
          sei pilastri istituzionali incaricati della custodia legale delle opere,
          delle pubblicazioni e dei brevetti.
        </p>

        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SIX_PILLARS.map((pillar) => (
            <li
              key={pillar.num}
              className="border border-aic-line rounded-lg p-5 bg-white"
            >
              <p className="text-[12.5px] font-bold text-aic-blue tabular-nums">
                {pillar.num}
              </p>
              <h3 className="mt-1 font-sans font-bold text-[17px] text-aic-ink leading-snug">
                {pillar.entity}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.6] text-aic-body">
                {pillar.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* I Due Maestri di Famiglia & Missione */}
      <section
        aria-labelledby="maestri-famiglia-title"
        className="pt-10 border-t border-aic-line grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <div className="lg:col-span-7 space-y-4">
          <h2
            id="maestri-famiglia-title"
            className="font-sans font-bold text-[24px] sm:text-[28px] text-aic-blue"
          >
            I Due Maestri di Famiglia — Arte &amp; Scienza
          </h2>
          <p className="text-[16px] leading-[1.68] text-aic-body">
            <strong className="font-bold text-aic-ink">
              Lucio Falace, la Scienza
            </strong>{' '}
            — Archivio Storico e Scientifico Paterno: la documentazione e le
            ricerche, pilastro scientifico e razionale dell&apos;opera.{' '}
            <strong className="font-bold text-aic-ink">
              Paolo Falace, l&apos;Arte
            </strong>{' '}
            — Archivio Storico Artistico, Teatrale, RAI e Cinematografico:
            quarant&apos;anni di attività artistica e culturale d&apos;avanguardia.
          </p>
          <p className="text-[15.5px] leading-[1.68] text-aic-body">
            La futura Fondazione Falace estende la propria missione oltre il
            patrimonio familiare, aprendo le porte al mondo intero, con lo stesso
            spirito che dal 2005 ad oggi ha guidato ogni passo di questo percorso.
            Dal 2005 il Dott. Luca Falace ospita e sostiene gratuitamente artisti e
            creativi di tutto il mondo sui suoi canali: prima con una mailing list di
            oltre 152.000 persone sul portale Ning, poi su tutte le piattaforme
            social.
          </p>
        </div>

        <aside className="lg:col-span-5 border border-aic-line rounded-lg p-6 bg-aic-surface space-y-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.055em] text-aic-blue">
            Digitalizzazione dei Servizi Culturali · Simulazione dimostrativa
          </p>
          <h3 className="font-sans font-bold text-[20px] text-aic-ink leading-snug">
            Humana Hub AIC
          </h3>
          <p className="text-[14.5px] leading-[1.62] text-aic-body">
            Portale internazionale dedicato alla tutela, valorizzazione,
            divulgazione e promozione delle Attività Intellettive Creative AIC:
            artisti, ricercatori e creativi tutelati dal copyright e dall&apos;AI
            con data certa. Tutti i profili e le opere nel dimostrativo sono
            simulazioni funzionali a scopo esemplificativo; il progetto è in fase di
            sviluppo.
          </p>
        </aside>
      </section>

      {/* Genesi e Proprietà intellettuale esclusiva */}
      <section
        aria-labelledby="genesi-ip-title"
        className="pt-10 border-t border-aic-line grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        <div className="space-y-4">
          <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
            Costituita il 20 settembre 2024, ore 12:50 · Inaugurata il 24 ottobre 2024
          </p>
          <h2
            id="genesi-ip-title"
            className="font-sans font-bold text-[23px] text-aic-ink"
          >
            Genesi della Fondazione Arte e Scienza
          </h2>
          <p className="text-[15.5px] leading-[1.68] text-aic-body">
            Il padre Lucio, la scienza, e lo zio Paolo, l&apos;arte: l&apos;impatto
            combinato delle due dimensioni forma la visione del Dott. Luca Falace,
            unire arte e scienza nelle Attività Intellettive Creative e nel Metodo
            AIC del Sincronismo Creativo. Atto notarile e statuto scritti
            personalmente dal Dott. Luca Falace e pubblicati online dal 2005;
            Fondazione AIC costituita il 20 settembre 2024 alle ore 12:50 e
            inaugurata il 24 ottobre 2024 a Villa Scipione, Napoli.
          </p>
          <p className="text-[15px] leading-[1.65] text-aic-muted">
            Terza ristampa de <em>Il Sincronismo Creativo</em> (2013): Biblioteca
            San Giorgio di Pistoia, undicesimo libro rilevante al mondo sulla
            sincronicità junghiana, unico italiano.
          </p>
        </div>

        <div className="border border-aic-line rounded-lg p-6 bg-white space-y-3.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-accent-red">
            Proprietà intellettuale in ogni parte
          </p>
          <h2 className="font-sans font-bold text-[21px] text-aic-ink leading-snug">
            Proprietà Intellettuale e Copyright di Luca Falace
          </h2>
          <p className="text-[14.5px] leading-[1.65] text-aic-body">
            Proprietà intellettuale esclusiva del Dott. Luca Falace su progetto
            Fondazione AIC, atto costitutivo, statuto, teoria, nome AIC Attività
            Intellettive Creative, significato, creazioni grafiche, logo e design.
            Diritti non ceduti alla Fondazione né a nessun altro membro, nemmeno con
            ratifica di atto e statuto.
          </p>
          <p className="text-[14px] leading-[1.6] text-aic-muted">
            Prove: carteggio con il notaio, pubblicazioni sui siti web dal 2005,
            Amazon 2017 Centro Culturale Arte e Scienza, libro Fondazione 2022,
            registrazioni OLAF SIAE e Ministero per i Beni Culturali dal 2005.
            Utilizzo previa autorizzazione esplicita e scritta.
          </p>
        </div>
      </section>

      {/* Nove Livelli della Sincronicità */}
      <section
        aria-labelledby="aic-livelli-title"
        className="pt-10 border-t border-aic-line"
      >
        <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
          Modello Teorico di Luca Falace
        </p>
        <h2
          id="aic-livelli-title"
          className="mt-1 font-sans font-bold text-[24px] sm:text-[28px] text-aic-ink leading-tight"
        >
          I Nove Livelli della Sincronicità — {SYNCHRONICITY_FORMULA}
        </h2>
        <p className="mt-2 text-[16px] leading-[1.65] text-aic-body max-w-[70ch]">
          {SYNCHRONICITY_DESCRIPTION}.
        </p>
        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 border-t border-aic-line pt-6">
          {SYNCHRONICITY_LEVELS.map((level) => (
            <li key={level.num} className="pb-5 border-b border-aic-line">
              <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue tabular-nums">
                Livello {level.num}
              </p>
              <h3 className="mt-1 font-sans font-bold text-[17px] text-aic-ink leading-snug">
                {level.title}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.6] text-aic-body">
                {level.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Nomi e acronimi cliccabili -> Enciclopedia AIC */}
      <section
        aria-labelledby="nomi-acronimi-title"
        className="pt-10 border-t border-aic-line"
      >
        <h2
          id="nomi-acronimi-title"
          className="font-sans font-bold text-[24px] sm:text-[28px] text-aic-blue"
        >
          Nomi e acronimi — Enciclopedia AIC
        </h2>
        <p className="mt-2 text-[15.5px] leading-[1.65] text-aic-muted max-w-[70ch]">
          Tocca un nome: si apre l&apos;Enciclopedia AIC già cercata su quella voce,
          con i testi integrali Medium e WordPress.
        </p>

        <div className="mt-7 space-y-10">
          {AIC_GLOSSARY_GROUPS.map((group) => (
            <div key={group.id}>
              <h3 className="font-sans font-bold text-[18px] text-aic-ink pb-2.5 border-b border-aic-line">
                {group.title}
              </h3>
              <ul
                role="list"
                className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {group.items.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onOpenEnciclopedia(item.query)}
                      className="w-full h-full border border-aic-line rounded-lg p-4 bg-white hover:border-aic-blue hover:bg-aic-surface transition-colors text-left flex flex-col justify-between cursor-pointer group"
                    >
                      <div>
                        <span className="font-sans font-bold text-[16.5px] text-aic-blue group-hover:underline block">
                          {item.label}
                        </span>
                        <span className="mt-1.5 text-[14px] leading-[1.55] text-aic-body block">
                          {item.description}
                        </span>
                      </div>
                      <span className="mt-3 text-[12.5px] font-bold text-aic-blue">
                        Enciclopedia AIC →
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Le 8 fasi della ricerca */}
      <section
        aria-labelledby="fasi-ricerca-title"
        className="pt-10 border-t border-aic-line"
      >
        <h2
          id="fasi-ricerca-title"
          className="font-sans font-bold text-[24px] sm:text-[28px] text-aic-blue"
        >
          Le fasi della ricerca
        </h2>
        <p className="mt-2 text-[15.5px] leading-[1.65] text-aic-muted max-w-[70ch]">
          Come si è sviluppata la ricerca, fase per fase, dalle radici al Campo
          Unificato. Tocca una fase per aprire le relative schede nella Timeline.
        </p>

        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {RESEARCH_PHASES.map((phase) => (
            <li key={phase.num}>
              <button
                type="button"
                onClick={() => onSelectPeriod('all', `Fase ${phase.num}`)}
                className="w-full h-full border border-aic-line rounded-lg p-5 bg-white hover:border-aic-blue hover:bg-aic-surface transition-colors text-left cursor-pointer"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-sans font-bold text-[14px] text-aic-blue tabular-nums">
                    {phase.num}
                  </span>
                  <span className="text-[12.5px] text-aic-muted tabular-nums">
                    {phase.range} · {phase.count}
                  </span>
                </div>
                <h3 className="mt-1.5 font-sans font-bold text-[18.5px] text-aic-ink leading-snug">
                  {phase.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-aic-body">
                  {phase.description}
                </p>
              </button>
            </li>
          ))}
        </ol>
      </section>

      {/* Registro Integrato Garanzie */}
      <section
        aria-labelledby="registro-garanzie-title"
        className="pt-10 border-t border-aic-line max-w-[820px]"
      >
        <h2
          id="registro-garanzie-title"
          className="font-sans font-bold text-[22px] text-aic-blue"
        >
          Registro Integrato Garanzie
        </h2>
        <ul
          role="list"
          className="mt-4 divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden"
        >
          {INTEGRATED_GUARANTEE_REGISTER.map((row) => (
            <li
              key={row.num}
              className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
            >
              <span className="text-[15.5px] text-aic-ink font-medium">
                <strong className="font-bold text-aic-blue tabular-nums mr-1.5">
                  {row.num}.
                </strong>
                {row.entity}
              </span>
              <span className="text-[14.5px] font-bold text-aic-muted tabular-nums">
                {row.value}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[13.5px] text-aic-muted">
          Premio Sviluppo Sostenibile Ecomondo 2014, con adesione del Presidente
          della Repubblica Italiana, primo su tutti.
        </p>
      </section>

      {/* Indice cronologico */}
      <section
        aria-labelledby="aic-indice-crono-title"
        className="pt-4 max-w-[760px]"
      >
        <div className="border border-aic-line rounded-lg overflow-hidden bg-white">
          <div className="px-5 py-4 border-b border-aic-line">
            <h2
              id="aic-indice-crono-title"
              className="font-sans font-bold text-[19px] sm:text-[21px] text-aic-blue leading-tight"
            >
              Indice cronologico
            </h2>
          </div>
          <ul role="list" className="divide-y divide-aic-line">
            {CHRONO_ERA_BUCKETS.map((period) => (
              <li key={period.id}>
                <button
                  type="button"
                  onClick={() => onSelectPeriod(period.id)}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left bg-white hover:bg-aic-surface transition-colors cursor-pointer"
                >
                  <span
                    className={`text-[15.5px] sm:text-[16px] leading-snug ${
                      period.id === 'all'
                        ? 'font-bold text-aic-ink'
                        : 'font-normal text-aic-body'
                    }`}
                  >
                    {period.label}
                  </span>
                  <span className="text-[14.5px] sm:text-[15px] text-aic-muted tabular-nums whitespace-nowrap shrink-0">
                    {period.countLabel}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
