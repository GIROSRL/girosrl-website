"use client"

import { motion } from "framer-motion"

const SERIF_DISPLAY = "var(--font-playfair), 'Playfair Display', Georgia, serif"
const SERIF_TEXT = "var(--font-garamond), 'EB Garamond', Georgia, serif"

/**
 * OPZIONE 4 — "Specimen vol. I"
 * Hero trattato come una monografia tipografica. Zero 3D, zero fotografia,
 * zero decorazione pittorica. Vive di una sola famiglia tipografica
 * (Playfair) a scale diverse, sistema editoriale stampato (register marks,
 * hairline rules, colophon), un singolo accento di rosso-tipografo.
 */
export default function Opzione4Page() {
  return (
    <main className="relative min-h-screen overflow-hidden" style={{ backgroundColor: "#ede6d4" }}>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          opacity: 0.12,
          mixBlendMode: "multiply",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(80,60,30,0.08) 100%)",
        }}
      />

      <RegisterMark position="top-left" />
      <RegisterMark position="top-right" />
      <RegisterMark position="bottom-left" />
      <RegisterMark position="bottom-right" />

      <div className="absolute inset-x-0 top-[112px] z-10">
        <div className="mx-auto flex max-w-[1680px] items-center justify-between px-10 md:px-16">
          <span
            className="text-[10px] font-medium uppercase"
            style={{
              letterSpacing: "0.32em",
              color: "#6b5a42",
              fontFamily: SERIF_TEXT,
            }}
          >
            GIRO SRL &nbsp;·&nbsp; Specimen{" "}
            <span style={{ color: "#b23b1a", fontStyle: "italic" }}>Vol. I</span>
          </span>
          <Rule className="mx-6 hidden h-px flex-1 md:block" />
          <span
            className="text-[10px] font-medium uppercase tabular-nums"
            style={{
              letterSpacing: "0.32em",
              color: "#6b5a42",
              fontFamily: SERIF_TEXT,
            }}
          >
            Cap. I di V &nbsp;·&nbsp; p. 001
          </span>
        </div>
      </div>

      <section className="relative mx-auto flex min-h-screen max-w-[1680px] flex-col justify-between px-10 pt-[180px] pb-16 md:px-16">
        <div className="relative mt-6 flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] font-medium uppercase"
            style={{
              letterSpacing: "0.5em",
              color: "#8a7558",
              fontFamily: SERIF_TEXT,
            }}
          >
            — Studio di consulenza digitale —
          </motion.p>

          <h1
            className="leading-[0.72] font-black"
            style={{
              color: "#141114",
              fontStyle: "italic",
              fontFamily: SERIF_DISPLAY,
              fontSize: "clamp(9rem, 22vw, 22rem)",
              letterSpacing: "-0.015em",
              marginTop: "0.5rem",
            }}
          >
            {["G", "I", "R", "O"].map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.1,
                  delay: 0.18 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
                style={{ marginRight: i < 3 ? "0.01em" : 0 }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm italic"
            style={{
              color: "#4a3a2a",
              marginTop: "0.5rem",
              fontFamily: SERIF_DISPLAY,
            }}
          >
            Catania, dal <span className="tracking-widest tabular-nums">MMXVIII</span>
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16"
        >
          <Rule className="h-px w-full" />
          <div className="grid grid-cols-12 gap-6 pt-6 md:gap-10">
            <ColophonCol
              label="Al servizio di"
              lines={["PMI italiane", "Oltre 40 clienti", "Dal 2018"]}
              className="col-span-6 md:col-span-3"
            />
            <ColophonCol
              label="Specialità"
              lines={[
                "I. Strategia",
                "II. Sviluppo",
                "III. Intelligenza",
                "IV. Brand",
                "V. Marketing",
              ]}
              className="col-span-6 md:col-span-3"
            />
            <ColophonCol
              label="Ubicazione"
              lines={["37° 30′ 09″ N", "15° 05′ 13″ E", "Via Etnea, CT"]}
              className="col-span-6 md:col-span-3"
            />
            <ColophonCol
              label="Prossimo capitolo"
              lines={["↓  Strategia", "Pagina II"]}
              className="col-span-6 md:col-span-3"
              highlight
            />
          </div>
          <Rule className="mt-6 h-px w-full" />
          <div className="mt-4 flex items-center justify-between">
            <span
              className="text-[10px] uppercase"
              style={{
                letterSpacing: "0.3em",
                color: "#8a7558",
                fontFamily: SERIF_TEXT,
              }}
            >
              Impostato in Playfair Display & EB Garamond · stampato a Catania,{" "}
              <span className="tracking-widest tabular-nums">MMXXVI</span>
            </span>
            <span
              className="text-[10px] uppercase"
              style={{
                letterSpacing: "0.3em",
                color: "#8a7558",
                fontFamily: SERIF_TEXT,
              }}
            >
              Colophon · in calce
            </span>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-2xl px-10 pb-16 md:px-16">
        <p className="text-[13px] italic" style={{ color: "#6b5a42", fontFamily: SERIF_DISPLAY }}>
          Tipografia sola, una sola famiglia (Playfair), sistema editoriale stampato: register
          marks, hairline rules, colophon in calce, numerazione romana, un&apos;unica macchia di
          rosso-tipografo. Niente 3D, niente fotografia, niente gradiente decorativo. Il brand vive
          della scala, dello spazio e del dettaglio.
        </p>
      </section>
    </main>
  )
}

function RegisterMark({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right"
}) {
  const pos: Record<string, string> = {
    "top-left": "top-[96px] left-6",
    "top-right": "top-[96px] right-6",
    "bottom-left": "bottom-6 left-6",
    "bottom-right": "bottom-6 right-6",
  }
  return (
    <div aria-hidden className={`pointer-events-none absolute z-20 ${pos[position]}`}>
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="6" stroke="#8a7558" strokeWidth="0.6" />
        <line x1="11" y1="0" x2="11" y2="22" stroke="#8a7558" strokeWidth="0.5" />
        <line x1="0" y1="11" x2="22" y2="11" stroke="#8a7558" strokeWidth="0.5" />
      </svg>
    </div>
  )
}

function Rule({ className = "" }: { className?: string }) {
  return <div aria-hidden className={className} style={{ background: "#c8b593" }} />
}

function ColophonCol({
  label,
  lines,
  className = "",
  highlight = false,
}: {
  label: string
  lines: string[]
  className?: string
  highlight?: boolean
}) {
  return (
    <div className={className}>
      <div
        className="text-[10px] font-medium uppercase"
        style={{
          letterSpacing: "0.3em",
          color: "#8a7558",
          marginBottom: "0.75rem",
          fontFamily: "var(--font-garamond), 'EB Garamond', Georgia, serif",
        }}
      >
        {label}
      </div>
      <ul className="space-y-1.5">
        {lines.map((line, i) => (
          <li
            key={i}
            className="text-[15px] leading-snug tabular-nums"
            style={{
              color: highlight ? "#b23b1a" : "#141114",
              fontStyle: highlight ? "italic" : "normal",
              fontFamily: "var(--font-garamond), 'EB Garamond', Georgia, serif",
            }}
          >
            {line}
          </li>
        ))}
      </ul>
    </div>
  )
}
