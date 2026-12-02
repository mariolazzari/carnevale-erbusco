import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  Heart,
  Drama,
  Music2,
  PartyPopper,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BlurFade,
  Marquee,
  Particles,
  ShimmerButton,
} from "@/components/ui/magic";
import { events, gallery } from "@/lib/data";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-image" />
      <div className="hero-overlay" />
      <Particles />
      <div className="hero-inner">
        <BlurFade>
          <p className="eyebrow light">
            <span /> DAL 1954 · NEL CUORE DELLA FRANCIACORTA
          </p>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h1>
            LA FESTA
            <br />
            PIÙ <em>COLORATA</em>
            <br />
            DELL’ANNO.
          </h1>
        </BlurFade>
        <BlurFade delay={0.2}>
          <p className="hero-copy">
            Un paese, mille colori, una tradizione che continua.
            <br />
            Il Carnevale di Erbusco ti aspetta.
          </p>
        </BlurFade>
        <BlurFade delay={0.3}>
          <div className="hero-actions">
            <ShimmerButton href="#programma">
              Scopri il programma <ArrowUpRight size={17} />
            </ShimmerButton>
            <a className="text-link light-link" href="#carnevale">
              La nostra storia <ArrowDown size={16} />
            </a>
          </div>
        </BlurFade>
      </div>
      <div className="hero-side-note">ERBUSCO · BRESCIA · ITALIA</div>
      <div className="hero-bottom">
        <span>UNA TRADIZIONE CHE UNISCE GENERAZIONI</span>
        <span>SCORRI PER SCOPRIRE ↓</span>
      </div>
    </section>
  );
}

export function Intro() {
  return (
    <section className="intro section-pad" id="carnevale">
      <BlurFade>
        <div className="section-kicker">01 / UNA STORIA DI COMUNITÀ</div>
        <div className="intro-grid">
          <h2>
            NON È SOLO
            <br />
            CARNEVALE.
            <br />
            <span>È ERBUSCO.</span>
          </h2>
          <div className="intro-text">
            <p className="lead">
              È il momento in cui il paese si riempie di musica, creatività e
              voglia di stare insieme.
            </p>
            <p>
              Una tradizione nata nel 1954 e portata avanti oggi
              dall’associazione “Arlecchino nel Paese delle Bollicine”, insieme
              ai volontari e alle realtà del territorio.
            </p>
            <a
              className="text-link"
              href="https://www.carnevaledierbusco.it/chi-siamo/"
              target="_blank"
              rel="noreferrer"
            >
              Scopri chi siamo <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </BlurFade>
      <div className="stats-row">
        <div>
          <strong>1954</strong>
          <span>La prima sfilata</span>
        </div>
        <div>
          <strong>2007</strong>
          <span>Nasce l’associazione</span>
        </div>
        <div>
          <strong>∞</strong>
          <span>La voglia di festeggiare</span>
        </div>
      </div>
    </section>
  );
}

export function MarqueeBand() {
  return (
    <Marquee>
      <span>ALLEGRIA</span>
      <b>✳</b>
      <span>TRADIZIONE</span>
      <b>✳</b>
      <span>FANTASIA</span>
      <b>✳</b>
      <span>COMUNITÀ</span>
      <b>✳</b>
    </Marquee>
  );
}

export function Program() {
  return (
    <section className="program section-pad" id="programma">
      <BlurFade>
        <div className="section-kicker">02 / SEGNA IN AGENDA</div>
        <div className="section-heading">
          <h2>
            IL PROSSIMO
            <br />
            <span>CAPITOLO.</span>
          </h2>
          <p>
            Stiamo preparando una nuova edizione.
            <br />
            Torna a trovarci per tutte le novità.
          </p>
        </div>
      </BlurFade>
      <div className="event-list">
        {events.map((event, i) => (
          <BlurFade delay={i * 0.08} key={event.title}>
            <article className="event-card">
              <div className="event-index">0{i + 1}</div>
              <div className="event-date">{event.day}</div>
              <div className="event-info">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>
              <span className="event-tag">{event.tag}</span>
              <ArrowUpRight className="event-arrow" />
            </article>
          </BlurFade>
        ))}
      </div>
      <p className="program-note">
        <CalendarDays size={16} /> Il calendario ufficiale 2027 sarà pubblicato
        dagli organizzatori.
      </p>
    </section>
  );
}

export function Parade() {
  return (
    <section className="parade" id="sfilata">
      <div className="parade-photo" />
      <div className="parade-content">
        <div className="section-kicker light">03 / IL CUORE DELLA FESTA</div>
        <h2>
          GRANDI CARRI.
          <br />
          <em>GRANDI EMOZIONI.</em>
        </h2>
        <p>
          Colori, musica, costumi e creatività: la sfilata è il momento in cui
          tutta l’energia del Carnevale prende vita per le strade di Erbusco.
        </p>
        <div className="parade-facts">
          <span>
            <Drama /> Carri allegorici
          </span>
          <span>
            <Users /> Gruppi mascherati
          </span>
          <span>
            <Music2 /> Musica e spettacolo
          </span>
        </div>
        <a
          className="text-link light-link"
          href="https://www.carnevaledierbusco.it/"
          target="_blank"
          rel="noreferrer"
        >
          Informazioni ufficiali <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section className="gallery-section section-pad" id="galleria">
      <BlurFade>
        <div className="section-kicker">04 / COLORI DA RICORDARE</div>
        <div className="section-heading">
          <h2>
            LA FESTA
            <br />
            <span>IN UNO SCATTO.</span>
          </h2>
          <p>
            Ogni edizione lascia ricordi.
            <br />
            Questi sono solo i primi coriandoli.
          </p>
        </div>
      </BlurFade>
      <div className="gallery-grid">
        {gallery.map((item, i) => (
          <BlurFade
            delay={i * 0.1}
            key={item.src}
            className={`gallery-item gallery-${i + 1}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
            <span>0{i + 1}</span>
          </BlurFade>
        ))}
      </div>
      <p className="gallery-disclaimer">
        Immagini illustrative: sostituire con le fotografie ufficiali del
        Carnevale di Erbusco.
      </p>
    </section>
  );
}

export function Join() {
  return (
    <section className="join section-pad" id="partecipa">
      <div className="join-sticker">
        <PartyPopper size={32} />
        <span>
          LA FESTA
          <br />È DI TUTTI!
        </span>
      </div>
      <BlurFade>
        <div className="section-kicker light">05 / DIVENTA PROTAGONISTA</div>
        <h2>
          IL CARNEVALE
          <br />
          LO <em>FACCIAMO</em>
          <br />
          INSIEME.
        </h2>
        <p>
          Hai un carro, un gruppo mascherato o semplicemente voglia di dare una
          mano? Entra a far parte della festa.
        </p>
        <a className="join-button" href="mailto:info@carnevaledierbusco.it">
          Contatta l’organizzazione <ArrowUpRight size={18} />
        </a>
      </BlurFade>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">
            <Sparkles size={21} />
          </span>
          <span>
            CARNEVALE <b>ERBUSCO</b>
          </span>
        </a>
        <span>DAL 1954 · UNA FESTA DI TUTTI</span>
        <a href="#top" className="back-top">
          TORNA SU ↑
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Carnevale di Erbusco</span>
        <span>Organizzato da Arlecchino nel Paese delle Bollicine</span>
        <a href="mailto:info@carnevaledierbusco.it">
          info@carnevaledierbusco.it
        </a>
      </div>
    </footer>
  );
}
