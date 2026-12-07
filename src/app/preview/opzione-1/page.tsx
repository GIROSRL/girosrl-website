"use client"

import dynamic from "next/dynamic"

const PreviewScene1 = dynamic(
  () => import("@/components/three/preview-scene-1").then((m) => m.PreviewScene1),
  { ssr: false }
)

const MATERIALS = [
  { mat: "Terracotta Etnea", area: "Strategia", color: "#c76a44" },
  { mat: "Marmo di Comiso", area: "Sviluppo", color: "#e8dcc4" },
  { mat: "Pietra lavica", area: "Intelligenza", color: "#1a1f2a" },
  { mat: "Ceramica limone", area: "Brand", color: "#e8b749" },
  { mat: "Vetro di mare", area: "Marketing", color: "#9db8d6" },
]

export default function Opzione1Page() {
  return (
    <main className="relative min-h-screen" style={{ backgroundColor: "#f3eee3" }}>
      {/* Paper grain */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          mixBlendMode: "multiply",
          opacity: 0.08,
        }}
      />

      <section className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 pt-[180px] pb-24 md:px-12">
        <div className="grid grid-cols-12 gap-8">
          <div className="relative z-10 col-span-12 lg:col-span-6">
            <p className="mb-8 font-sans text-[11px] tracking-[0.4em] text-[#8a6d4a] uppercase">
              Consulenza digitale · Catania · dal 2018
            </p>
            <h1 className="font-display text-[clamp(3rem,6.5vw,5.5rem)] leading-[0.95] font-bold tracking-tight text-[#1a1510]">
              Un solo <em className="text-[#c76a44] not-italic">partner.</em>
              <br />
              Infinite direzioni.
            </h1>
            <p className="mt-10 max-w-md font-sans text-[15px] leading-relaxed text-[#4a3a2a]">
              Dal 2018 lavoriamo accanto alle PMI italiane. Strategia, sviluppo, intelligenza
              artificiale, brand e marketing — un partner solo, cinque direzioni coerenti.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#"
                className="rounded-full bg-[#1a1510] px-7 py-3 font-sans text-sm font-medium text-white transition hover:bg-[#2a2420]"
              >
                Prenota una call
              </a>
              <a
                href="#"
                className="rounded-full border border-[#1a1510]/30 px-7 py-3 font-sans text-sm font-medium text-[#1a1510] transition hover:bg-[#1a1510]/5"
              >
                I percorsi
              </a>
            </div>
          </div>
          <div className="relative col-span-12 h-[500px] lg:col-span-6 lg:h-[560px]">
            <PreviewScene1 />
          </div>
        </div>

        {/* Material legend */}
        <div className="mt-20 grid grid-cols-5 gap-6 border-t border-[#1a1510]/15 pt-10">
          {MATERIALS.map((x) => (
            <div key={x.area}>
              <div
                className="mb-3 h-10 w-10 rounded-full shadow-inner ring-1 ring-black/10"
                style={{ background: x.color }}
              />
              <div className="font-display text-sm font-semibold text-[#1a1510]">{x.area}</div>
              <div className="mt-1 font-sans text-[10px] tracking-wider text-[#8a6d4a] uppercase">
                {x.mat}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-16 max-w-xl font-sans text-[13px] text-[#8a6d4a] italic">
          Un oggetto grosso al centro, 5 campioni di materiale sparsi che rappresentano i servizi
          come MATERIE, non come colori astratti. Sfondo carta: rompe con il 99% dei siti "AI" che
          vivono su dark.
        </p>
      </section>
    </main>
  )
}
