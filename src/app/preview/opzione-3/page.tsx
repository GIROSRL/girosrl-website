"use client"

import dynamic from "next/dynamic"

const PreviewScene3 = dynamic(
  () => import("@/components/three/preview-scene-3").then((m) => m.PreviewScene3),
  { ssr: false }
)

const TOOLS = [
  { obj: "Libro", area: "Strategia" },
  { obj: "Moduli", area: "Sviluppo" },
  { obj: "Nodo", area: "Intelligenza" },
  { obj: "Penna", area: "Brand" },
  { obj: "Megafono", area: "Marketing" },
]

export default function Opzione3Page() {
  return (
    <main className="relative min-h-screen" style={{ backgroundColor: "#eae2d1" }}>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          opacity: 0.1,
          mixBlendMode: "multiply",
        }}
      />

      <section className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center px-6 pt-[180px] pb-24 md:px-12">
        <p className="mb-6 font-sans text-[11px] tracking-[0.4em] text-[#6e5a44] uppercase">
          Lo studio — Catania
        </p>
        <h1 className="font-display max-w-4xl text-center text-[clamp(3rem,6.5vw,5.5rem)] leading-[0.95] font-bold tracking-tight text-[#1a1510]">
          Gli attrezzi del mestiere.
          <br />
          <em className="text-[#6e5a44] not-italic">Cinque, in ordine.</em>
        </h1>

        <div className="relative mt-4 h-[600px] w-full">
          <PreviewScene3 />
        </div>

        <div className="mt-2 grid w-full max-w-4xl grid-cols-5 gap-6">
          {TOOLS.map((x) => (
            <div key={x.area} className="text-center">
              <div className="font-display text-sm font-semibold text-[#1a1510]">{x.area}</div>
              <div className="mt-1 font-sans text-[10px] tracking-wider text-[#8a6d4a] uppercase">
                {x.obj}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-14 max-w-xl text-center font-sans text-[13px] text-[#8a6d4a] italic">
          Oggetti riconoscibili (libro, moduli, nodo, penna, megafono) su un banco. Scena, non
          sistema solare. Lo scroll zooma su ogni strumento.
        </p>
      </section>
    </main>
  )
}
