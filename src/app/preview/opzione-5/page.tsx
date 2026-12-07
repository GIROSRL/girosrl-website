"use client"

import { useRef, useState, useCallback } from "react"
import dynamic from "next/dynamic"

const ParticleScene = dynamic(() => import("./_scene").then((m) => m.ParticleScene), { ssr: false })

const SERIF = "var(--font-playfair-5), 'Playfair Display', Georgia, serif"
const SANS = "var(--font-sans), 'Inter', 'Helvetica Neue', Arial, sans-serif"

const SHAPE_LABELS = ["Inizio", "Strategia", "Sviluppo", "Intelligenza", "Brand", "Marketing"]

const STAGES = [
  // s0 è l'hero (gestito a parte)
  {
    num: "01 / 05",
    name: "STRATEGIA",
    kicker: "Direzione,",
    heading: "visione, metodo.",
    body: "Quando la tecnologia corre più veloce delle decisioni, serve qualcuno che si siede accanto a te, ascolta e aiuta a mettere a fuoco. Partiamo da una conversazione, non da un listino.",
    tags: "Consulenza strategica digital · Digital transformation per PMI · Analisi processi · Roadmap 6-18 mesi",
  },
  {
    num: "02 / 05",
    name: "SVILUPPO",
    kicker: "Costruiamo",
    heading: "ciò che serve.",
    body: "Siti web, e-commerce, dashboard gestionali, web app su misura. Scegliamo la tecnologia giusta per ogni progetto. Il codice è tuo al 100%.",
    tags: "Siti e landing ad alta performance · E-commerce su misura · Dashboard gestionali · CRM integrati",
  },
  {
    num: "03 / 05",
    name: "INTELLIGENZA",
    kicker: "AI che lavora per te,",
    heading: "non al posto tuo.",
    body: "Chat integrate nelle dashboard, riconoscimento documenti via OCR, analisi dati automatizzata. Problemi concreti, con privacy garantita.",
    tags: "Chat AI nelle dashboard · OCR + AI sui documenti · Automazione processi · Agenti AI personalizzati",
  },
  {
    num: "04 / 05",
    name: "BRAND",
    kicker: "Come il valore",
    heading: "arriva al mercato.",
    body: "Logo, palette, tipografia, brandbook e applicazioni. Identità visive che crescono nel tempo, coordinate con una rete di designer selezionati.",
    tags: "Logo e identità visiva · Palette e tipografia · Brandbook · Materiali stampa coordinati",
  },
  {
    num: "05 / 05",
    name: "MARKETING",
    kicker: "Dal contenuto",
    heading: "alla performance.",
    body: "Meta Ads, Google Ads, contenuti foto e video, dashboard di performance. Gestiamo l'intero funnel oppure ti affianchiamo: decidi tu.",
    tags: "Campagne Meta e Google Ads · Contenuti foto e video · Social media · Report mensili",
    cta: { label: "SCOPRI I PERCORSI", href: "#percorsi" },
  },
]

const STATS = [
  { n: "14", plus: true, label: "Progetti completati", small: "DAL 2018" },
  { n: "8", plus: true, label: "Anni di esperienza", small: "NEL DIGITALE" },
  { n: "6", plus: true, label: "Clienti attivi", small: "PMI E STARTUP" },
  { n: "5", plus: false, label: "Aree di competenza", small: "UN SOLO PARTNER" },
]

const PATHS = [
  {
    n: "01",
    title: "Parti",
    kicker: "DA ZERO A PRESENZA DIGITALE",
    body: "Per chi sta nascendo o vuole ricominciare con basi solide. Identità, sito, primi contenuti, strategia iniziale.",
    duration: "6-8 settimane",
    price: "da €5.000",
  },
  {
    n: "02",
    title: "Cresci",
    kicker: "DA PRESENZA A PERFORMANCE",
    body: "Per chi c'è già ma vuole crescere in modo misurabile. Marketing che genera lead, CRM che non perde nessuno, dati che guidano le decisioni.",
    duration: "min. 6 mesi",
    price: "da €1.500/mese",
  },
  {
    n: "03",
    title: "Trasforma",
    kicker: "DA AZIENDA A ORGANIZZAZIONE DIGITALE",
    body: "Per chi vuole ripensare l'intera operatività. AI e automazione, ridisegno dei processi, strumenti interni su misura.",
    duration: "pilota 3-6 mesi",
    price: "da €15.000",
  },
]

const CLIENTS: { name: string; logo: string | null; h: number }[] = [
  { name: "VIRAUTO FORD", logo: "/logos/virauto.png", h: 60 },
  { name: "SICILIA CLASSICA", logo: "/logos/sicilia-classica.svg", h: 68 },
  { name: "SOUTH UNCONVENTIONAL", logo: null, h: 0 },
  { name: "SICILERY", logo: "/logos/sicilery.png", h: 64 },
  { name: "HELMÈ", logo: null, h: 0 },
]

const PAGE_CSS = `
  html, body { background: #080d1a; }
  .o5-nav a { color: #b8cfe8; }
  .o5-nav a:hover { color: #ffffff; }
  .o5-btn-primary:hover { background: #e6f1fb; }
  .o5-btn-ghost:hover { border-color: #5bb3f0; color: #ffffff; }
  .o5-card:hover { border-color: #2d6abf; }
  .o5-dot:hover span { background: #7ec0f0 !important; }
  @keyframes o5In { from { opacity: 0; transform: translateY(18px); filter: blur(6px) } to { opacity: 1; transform: none; filter: none } }
  .o5-in { animation: o5In .8s cubic-bezier(.2,.7,.2,1) both }
  .o5-in-2 { animation: o5In .8s .12s cubic-bezier(.2,.7,.2,1) both }
  .o5-stars { position: relative; background-color: #080d1a;
    background-image:
      radial-gradient(1px 1px at 23px 41px, rgba(184,207,232,.7), transparent),
      radial-gradient(1px 1px at 141px 187px, rgba(184,207,232,.45), transparent),
      radial-gradient(1px 1px at 297px 63px, rgba(184,207,232,.6), transparent),
      radial-gradient(1px 1px at 211px 322px, rgba(126,192,240,.55), transparent),
      radial-gradient(1px 1px at 352px 254px, rgba(184,207,232,.35), transparent),
      radial-gradient(1px 1px at 78px 289px, rgba(184,207,232,.5), transparent),
      radial-gradient(1px 1px at 189px 112px, rgba(184,207,232,.3), transparent);
    background-size: 380px 380px;
  }
  .o5-stars::before, .o5-stars::after { content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 1 }
  .o5-stars::before {
    background-image:
      radial-gradient(1px 1px at 61px 97px, #e6f1fb, transparent),
      radial-gradient(1px 1px at 402px 233px, #b8cfe8, transparent),
      radial-gradient(1px 1px at 266px 461px, #7ec0f0, transparent),
      radial-gradient(1px 1px at 489px 38px, #b8cfe8, transparent),
      radial-gradient(1px 1px at 133px 377px, #e6f1fb, transparent);
    background-size: 520px 520px;
    animation: o5Tw 5s ease-in-out infinite alternate;
  }
  .o5-stars::after {
    background-image:
      radial-gradient(1.6px 1.6px at 170px 210px, #e6f1fb, transparent),
      radial-gradient(1.4px 1.4px at 610px 520px, #7ec0f0, transparent),
      radial-gradient(1.6px 1.6px at 420px 90px, #b8cfe8, transparent),
      radial-gradient(1.2px 1.2px at 35px 640px, #e6f1fb, transparent);
    background-size: 760px 760px;
    animation: o5Tw 8s 2s ease-in-out infinite alternate-reverse;
  }
  @keyframes o5Tw { from { opacity: .12 } to { opacity: .5 } }
  .o5-stars-global { position: fixed !important; inset: 0; z-index: 0; pointer-events: none; }
  .o5-client { display: flex; align-items: center; justify-content: center; min-width: 120px; height: 72px; cursor: default; }
  .o5-client-logo { width: auto; max-width: 180px; filter: brightness(0) invert(1); opacity: .55; transition: filter .4s ease, opacity .4s ease; }
  .o5-client:hover .o5-client-logo { filter: none; opacity: 1; }
  .o5-client-wordmark { font-family: 'Playfair Display', Georgia, serif; font-weight: 500; font-size: 20px; letter-spacing: 3px; color: #e6f1fb; opacity: .55; transition: opacity .4s ease, color .4s ease; white-space: nowrap; }
  .o5-client:hover .o5-client-wordmark { opacity: 1; color: #ffffff; }
  @media (prefers-reduced-motion: reduce) {
    .o5-in, .o5-in-2, .o5-stars::before, .o5-stars::after { animation: none }
  }
  @media (max-width: 760px) {
    .o5-nav-main { display: none }
    .o5-hide-sm { display: none }
    .o5-rail { display: none }
  }
`

export default function Opzione5Page() {
  const journeyRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState(0)
  const onStageChange = useCallback((idx: number) => setStage(idx), [])

  const goTo = (i: number) => {
    const w = window as unknown as { __giroGoTo?: (i: number) => void }
    w.__giroGoTo?.(i)
  }

  return (
    <div
      id="top"
      style={{
        background: "transparent",
        color: "#ffffff",
        fontFamily: SANS,
        minWidth: 0,
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <div className="o5-stars o5-stars-global" aria-hidden="true" />

      {/* ======== VIAGGIO PINNATO ======== */}
      <section
        ref={journeyRef}
        aria-label="Il viaggio tra le aree GIRO"
        style={{ position: "relative", background: "#05080f" }}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            id={`g-step-${i}`}
            style={{
              position: "absolute",
              left: 0,
              top: `${i * 760}px`,
              width: 1,
              height: 1,
            }}
          />
        ))}

        <div
          ref={stageRef}
          style={{
            position: "sticky",
            top: 0,
            height: "min(100vh, 920px)",
            minHeight: 640,
            overflow: "hidden",
            zIndex: 1,
          }}
        >
          <ParticleScene
            journeyRef={journeyRef}
            stageRef={stageRef}
            onStageChange={onStageChange}
          />

          {/* HEADER */}
          <header
            style={{
              position: "relative",
              zIndex: 3,
              width: "100%",
              maxWidth: 1200,
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "22px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <a
              href="#g-step-0"
              aria-label="GIRO SRL — Home"
              style={{ display: "flex", alignItems: "center", gap: 12, color: "#ffffff" }}
            >
              <svg width="34" height="34" viewBox="-60 -60 120 120" aria-hidden="true">
                <circle
                  cx="0"
                  cy="0"
                  r="50"
                  fill="none"
                  stroke="#1a3a6e"
                  strokeWidth="0.8"
                  strokeDasharray="3.5 3"
                />
                <circle cx="0" cy="0" r="34" fill="none" stroke="#2d6abf" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="20" fill="none" stroke="#1e4a8a" strokeWidth="0.8" />
                <circle cx="0" cy="0" r="11" fill="#3a8fe8" />
                <circle cx="35" cy="-35" r="5.5" fill="#5bb3f0" />
                <line
                  x1="8"
                  y1="-8"
                  x2="30"
                  y2="-30"
                  stroke="#2d6abf"
                  strokeWidth="0.8"
                  strokeDasharray="2 2"
                />
                <path
                  d="M -50 0 A 50 50 0 0 1 0 -50"
                  fill="none"
                  stroke="#3a8fe8"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span style={{ fontSize: 20, fontWeight: 200, letterSpacing: 8 }}>GIRO</span>
            </a>

            <nav
              className="o5-nav o5-nav-main"
              aria-label="Principale"
              style={{
                display: "flex",
                gap: 4,
                padding: 5,
                border: "1px solid rgba(184,207,232,0.16)",
                borderRadius: 999,
                background: "rgba(13,20,36,0.6)",
                fontSize: 13,
              }}
            >
              <a
                href="#g-step-0"
                style={{
                  padding: "8px 16px",
                  borderRadius: 999,
                  background: "rgba(58,143,232,0.14)",
                  color: "#ffffff",
                }}
              >
                Home
              </a>
              <a href="#chi-siamo" style={{ padding: "8px 16px", borderRadius: 999 }}>
                Chi siamo
              </a>
              <a href="#percorsi" style={{ padding: "8px 16px", borderRadius: 999 }}>
                Percorsi
              </a>
              <a href="#g-step-1" style={{ padding: "8px 16px", borderRadius: 999 }}>
                Servizi
              </a>
              <a href="#contatti" style={{ padding: "8px 16px", borderRadius: 999 }}>
                Contatti
              </a>
            </nav>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <a
                href="#top"
                className="o5-btn-ghost o5-hide-sm"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "9px 14px",
                  border: "1px solid rgba(184,207,232,0.2)",
                  borderRadius: 999,
                  color: "#b8cfe8",
                  fontSize: 12,
                  letterSpacing: 1,
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
                </svg>
                IT
              </a>
              <a
                href="#contatti"
                className="o5-btn-ghost"
                style={{
                  padding: "10px 18px",
                  border: "1px solid rgba(184,207,232,0.28)",
                  borderRadius: 999,
                  color: "#ffffff",
                  fontSize: 13,
                }}
              >
                Prenota una call
              </a>
            </div>
          </header>

          {/* STAGE 0: HERO */}
          {stage === 0 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                boxSizing: "border-box",
                padding: "150px 24px 28px",
              }}
            >
              <p
                className="o5-in"
                style={{
                  margin: "0 0 22px",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 4,
                  color: "#5bb3f0",
                }}
              >
                CONSULENZA DIGITALE · CATANIA
              </p>
              <h1
                className="o5-in"
                style={{
                  margin: 0,
                  fontWeight: 400,
                  lineHeight: 1.04,
                  letterSpacing: "-0.5px",
                  textWrap: "balance",
                }}
              >
                <span
                  style={{
                    display: "block",
                    fontFamily: SANS,
                    fontWeight: 200,
                    fontSize: "clamp(40px, 6vw, 72px)",
                  }}
                >
                  Un solo partner.
                </span>
                <span
                  style={{
                    display: "block",
                    fontFamily: SERIF,
                    fontWeight: 700,
                    fontSize: "clamp(44px, 6.6vw, 80px)",
                  }}
                >
                  Infinite direzioni.
                </span>
              </h1>
              <p
                className="o5-in-2"
                style={{
                  margin: "26px 0 0",
                  maxWidth: 560,
                  fontSize: 16,
                  lineHeight: 1.65,
                  color: "#8a9ab5",
                  textWrap: "pretty",
                }}
              >
                Al centro del tuo progetto, in ogni fase. Strategia, sviluppo e AI per la
                trasformazione digitale delle PMI italiane.
              </p>
              <div
                className="o5-in-2"
                style={{
                  marginTop: 34,
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                <a
                  href="#g-step-1"
                  className="o5-btn-ghost"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    minHeight: 48,
                    boxSizing: "border-box",
                    padding: "0 22px",
                    border: "1px solid rgba(184,207,232,0.28)",
                    borderRadius: 999,
                    color: "#ffffff",
                    fontSize: 14,
                  }}
                >
                  Scopri i servizi
                </a>
                <a
                  href="#contatti"
                  className="o5-btn-primary"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    minHeight: 48,
                    boxSizing: "border-box",
                    padding: "0 6px 0 22px",
                    borderRadius: 999,
                    background: "#ffffff",
                    color: "#080d1a",
                    fontSize: 14,
                    fontWeight: 500,
                    boxShadow: "0 0 40px rgba(58,143,232,0.35)",
                  }}
                >
                  Prenota una call
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: "#080d1a",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path d="M2 8h12M9 3l5 5-5 5" />
                    </svg>
                  </span>
                </a>
              </div>
              <div
                style={{
                  marginTop: "auto",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span style={{ fontSize: 10, letterSpacing: 4, color: "#8a9ab5" }}>SCORRI</span>
                <span
                  style={{
                    width: 1,
                    height: 32,
                    background: "linear-gradient(#3a8fe8, rgba(58,143,232,0))",
                  }}
                />
              </div>
            </div>
          )}

          {/* STAGE 1–5: SERVIZI */}
          {stage > 0 && STAGES[stage - 1] && <StageContent key={stage} data={STAGES[stage - 1]!} />}

          {/* RAIL VERTICALE */}
          <nav
            className="o5-rail"
            aria-label="Sezioni del viaggio"
            style={{
              position: "absolute",
              zIndex: 3,
              right: 20,
              top: "50%",
              transform: "translateY(-50%)",
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {SHAPE_LABELS.map((label, i) => (
              <button
                key={i}
                type="button"
                className="o5-dot"
                onClick={() => goTo(i)}
                aria-label={label}
                style={{
                  width: 44,
                  height: 32,
                  padding: 0,
                  background: "none",
                  border: 0,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={
                    stage === i
                      ? {
                          width: 3,
                          height: 22,
                          borderRadius: 2,
                          background: "#3a8fe8",
                          boxShadow: "0 0 12px rgba(58,143,232,0.8)",
                        }
                      : { width: 3, height: 8, borderRadius: 2, background: "#2d3e5e" }
                  }
                />
              </button>
            ))}
          </nav>
        </div>

        {/* Spacer per lo scroll */}
        <div aria-hidden="true" style={{ height: 3800 }} />
      </section>

      {/* Sezioni sotto il viaggio: lo starfield globale fisso dietro fa già
          da sfondo, così è coerente in tutta la home e non raddoppia la densità. */}
      <div>
        {/* ======== NUMERI ======== */}
        <section
          id="chi-siamo"
          style={{ position: "relative", zIndex: 2, borderTop: "1px solid #1a2a4a" }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "96px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 56,
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 24,
              }}
            >
              <h2
                style={{
                  margin: 0,
                  maxWidth: 640,
                  fontFamily: SERIF,
                  fontWeight: 700,
                  fontSize: "clamp(30px, 3.6vw, 44px)",
                  lineHeight: 1.15,
                  textWrap: "balance",
                }}
              >
                Pochi clienti alla volta.{" "}
                <span style={{ fontStyle: "italic", fontWeight: 400, color: "#5bb3f0" }}>
                  Volutamente.
                </span>
              </h2>
              <p
                style={{
                  margin: 0,
                  maxWidth: 380,
                  fontSize: 14,
                  lineHeight: 1.65,
                  color: "#8a9ab5",
                }}
              >
                Partiamo da una conversazione, non da un listino. Entriamo nel tuo business prima di
                proporre soluzioni, e poi rimaniamo.
              </p>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
                gap: 1,
                background: "#1a2a4a",
                border: "1px solid #1a2a4a",
              }}
            >
              {STATS.map((s) => (
                <div
                  key={s.label}
                  style={{
                    background: "#080d1a",
                    padding: "32px 28px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  <span style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 56, lineHeight: 1 }}>
                    {s.n}
                    {s.plus && <span style={{ color: "#3a8fe8" }}>+</span>}
                  </span>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{s.label}</span>
                  <span style={{ fontSize: 10, letterSpacing: 2.5, color: "#8a9ab5" }}>
                    {s.small}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======== PERCORSI ======== */}
        <section
          id="percorsi"
          style={{
            position: "relative",
            zIndex: 2,
            background: "rgba(13,20,36,0.55)",
            borderTop: "1px solid #1a2a4a",
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "96px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 48,
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <p
                style={{
                  margin: "0 0 16px",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 4,
                  color: "#5bb3f0",
                }}
              >
                PERCORSI INTEGRATI
              </p>
              <h2
                style={{
                  margin: 0,
                  fontFamily: SERIF,
                  fontWeight: 700,
                  fontSize: "clamp(30px, 3.6vw, 44px)",
                  lineHeight: 1.15,
                }}
              >
                Ogni azienda è in un momento diverso.
              </h2>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
                gap: 20,
              }}
            >
              {PATHS.map((p) => (
                <a
                  key={p.n}
                  href="#contatti"
                  className="o5-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                    padding: "32px 28px",
                    border: "1px solid #1a2a4a",
                    borderRadius: 16,
                    background: "#080d1a",
                    color: "#ffffff",
                    transition: "border-color .3s",
                  }}
                >
                  <span
                    style={{ fontSize: 10, fontWeight: 600, letterSpacing: 3, color: "#8a9ab5" }}
                  >
                    {p.n}
                  </span>
                  <span style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 34 }}>
                    {p.title}
                  </span>
                  <span
                    style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2.5, color: "#5bb3f0" }}
                  >
                    {p.kicker}
                  </span>
                  <span style={{ fontSize: 14, lineHeight: 1.65, color: "#8a9ab5", flexGrow: 1 }}>
                    {p.body}
                  </span>
                  <span
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      paddingTop: 16,
                      borderTop: "1px solid #1a2a4a",
                      fontSize: 12,
                      color: "#b8cfe8",
                    }}
                  >
                    <span>{p.duration}</span>
                    <span>{p.price}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ======== CLIENTI ======== */}
        <section style={{ position: "relative", zIndex: 2, borderTop: "1px solid #1a2a4a" }}>
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "72px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 32,
              alignItems: "center",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 4,
                color: "#8a9ab5",
              }}
            >
              HANNO SCELTO GIRO
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
                columnGap: 64,
                rowGap: 24,
              }}
            >
              {CLIENTS.map((c) => (
                <div key={c.name} className="o5-client">
                  {c.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={c.logo}
                      alt={c.name}
                      className="o5-client-logo"
                      style={{ height: c.h }}
                    />
                  ) : (
                    <span className="o5-client-wordmark">{c.name}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======== CTA FINALE ======== */}
        <section
          id="contatti"
          style={{
            position: "relative",
            zIndex: 2,
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(58,143,232,0.08), rgba(5,8,15,0.4) 70%)",
            borderTop: "1px solid #1a2a4a",
            overflow: "hidden",
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="-60 -60 120 120"
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 640,
              height: 640,
              transform: "translate(-50%, -50%)",
              opacity: 0.18,
            }}
          >
            <circle
              cx="0"
              cy="0"
              r="50"
              fill="none"
              stroke="#3a8fe8"
              strokeWidth="0.3"
              strokeDasharray="1.5 1.5"
            />
            <circle cx="0" cy="0" r="34" fill="none" stroke="#3a8fe8" strokeWidth="0.4" />
            <circle cx="0" cy="0" r="20" fill="none" stroke="#3a8fe8" strokeWidth="0.3" />
            <circle cx="35" cy="-35" r="2" fill="#5bb3f0" />
            <path
              d="M -50 0 A 50 50 0 0 1 0 -50"
              fill="none"
              stroke="#5bb3f0"
              strokeWidth="0.6"
              strokeLinecap="round"
            />
          </svg>
          <div
            style={{
              position: "relative",
              maxWidth: 760,
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "140px 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 24,
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 4,
                color: "#5bb3f0",
              }}
            >
              INIZIAMO DA UNA CHIACCHIERATA
            </p>
            <h2
              style={{
                margin: 0,
                fontFamily: SERIF,
                fontWeight: 700,
                fontSize: "clamp(34px, 5vw, 60px)",
                lineHeight: 1.08,
                textWrap: "balance",
              }}
            >
              Raccontaci dove vuoi andare.
            </h2>
            <p
              style={{ margin: 0, maxWidth: 480, fontSize: 15, lineHeight: 1.65, color: "#8a9ab5" }}
            >
              La call conoscitiva è gratuita e senza impegno. Anche solo da una conversazione
              possono nascere idee utili al tuo business.
            </p>
            <div
              style={{
                marginTop: 8,
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <a
                href="mailto:rocco.leone@girosrl.com"
                className="o5-btn-primary"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  minHeight: 48,
                  boxSizing: "border-box",
                  padding: "0 6px 0 22px",
                  borderRadius: 999,
                  background: "#ffffff",
                  color: "#080d1a",
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                Prenota una call
                <span
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "#080d1a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M2 8h12M9 3l5 5-5 5" />
                  </svg>
                </span>
              </a>
              <a
                href="tel:+393932743260"
                className="o5-btn-ghost"
                style={{
                  display: "flex",
                  alignItems: "center",
                  minHeight: 48,
                  boxSizing: "border-box",
                  padding: "0 22px",
                  border: "1px solid rgba(184,207,232,0.28)",
                  borderRadius: 999,
                  color: "#ffffff",
                  fontSize: 14,
                }}
              >
                +39 393 274 3260
              </a>
            </div>
          </div>
        </section>

        {/* ======== FOOTER ======== */}
        <footer
          style={{
            position: "relative",
            zIndex: 2,
            background: "rgba(5,8,15,0.5)",
            borderTop: "1px solid #1a2a4a",
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "56px 24px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 40,
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
                gap: 32,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <span style={{ fontSize: 22, fontWeight: 200, letterSpacing: 10 }}>GIRO</span>
                <span style={{ fontSize: 10, letterSpacing: 2.5, color: "#7ec0f0" }}>
                  UN SOLO PARTNER. INFINITE DIREZIONI.
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13 }}>
                <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: 3, color: "#8a9ab5" }}>
                  NAVIGA
                </span>
                <a href="#chi-siamo" style={{ color: "#b8cfe8" }}>
                  Chi siamo
                </a>
                <a href="#percorsi" style={{ color: "#b8cfe8" }}>
                  Percorsi
                </a>
                <a href="#g-step-1" style={{ color: "#b8cfe8" }}>
                  Servizi
                </a>
                <a href="#contatti" style={{ color: "#b8cfe8" }}>
                  Contatti
                </a>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  fontSize: 13,
                  color: "#b8cfe8",
                }}
              >
                <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: 3, color: "#8a9ab5" }}>
                  CONTATTI
                </span>
                <a href="mailto:rocco.leone@girosrl.com" style={{ color: "#b8cfe8" }}>
                  rocco.leone@girosrl.com
                </a>
                <a href="tel:+393932743260" style={{ color: "#b8cfe8" }}>
                  +39 393 274 3260
                </a>
                <span>Viale Ulisse 22, Catania</span>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                gap: 12,
                paddingTop: 24,
                borderTop: "1px solid #1a2a4a",
                fontSize: 11,
                color: "#8a9ab5",
              }}
            >
              <span>© 2026 GI.R.O. SRL · P.IVA 04331240871</span>
              <span style={{ display: "flex", gap: 20 }}>
                <a href="#top" style={{ color: "#8a9ab5" }}>
                  Privacy
                </a>
                <a href="#top" style={{ color: "#8a9ab5" }}>
                  Cookie
                </a>
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

function StageContent({ data }: { data: (typeof STAGES)[number] }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 2,
        maxWidth: 1200,
        margin: "0 auto",
        boxSizing: "border-box",
        padding: "120px 72px 56px 24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 32,
      }}
    >
      <div className="o5-in" style={{ maxWidth: 560 }}>
        <p
          style={{
            margin: "0 0 16px",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: 4,
            color: "#5bb3f0",
          }}
        >
          {data.num} · {data.name}
        </p>
        <h2 style={{ margin: 0, fontWeight: 400, lineHeight: 1.08 }}>
          <span style={{ display: "block", fontWeight: 200, fontSize: "clamp(32px, 4vw, 48px)" }}>
            {data.kicker}
          </span>
          <span
            style={{
              display: "block",
              fontFamily: SERIF,
              fontWeight: 700,
              fontSize: "clamp(34px, 4.4vw, 54px)",
            }}
          >
            {data.heading}
          </span>
        </h2>
      </div>
      <div
        className="o5-in-2"
        style={{ alignSelf: "flex-end", maxWidth: 400, display: "flex", gap: 18 }}
      >
        <div
          style={{
            width: 1,
            flexShrink: 0,
            background: "linear-gradient(#3a8fe8, rgba(58,143,232,0.1))",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: "#b8cfe8" }}>{data.body}</p>
          <p style={{ margin: 0, fontSize: 12, lineHeight: 1.8, color: "#8a9ab5" }}>{data.tags}</p>
          {data.cta && (
            <a
              href={data.cta.href}
              style={{
                marginTop: 4,
                alignSelf: "flex-start",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: 2,
                color: "#5bb3f0",
                borderBottom: "1px solid #5bb3f0",
                paddingBottom: 3,
              }}
            >
              {data.cta.label}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
