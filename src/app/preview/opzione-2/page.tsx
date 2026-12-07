const SERVICES = [
  {
    n: "01",
    title: "Strategia",
    desc: "Direzione, visione, metodo. Partiamo da una call, non da un listino.",
  },
  {
    n: "02",
    title: "Sviluppo",
    desc: "Web, app, piattaforme interne. Tattili, veloci, mantenibili.",
  },
  {
    n: "03",
    title: "Intelligenza",
    desc: "AI che si misura in minuti risparmiati e decisioni più nitide.",
  },
  {
    n: "04",
    title: "Brand",
    desc: "Identità, voce, sistema visivo. Coerenti dal biglietto da visita al pitch.",
  },
  {
    n: "05",
    title: "Marketing",
    desc: "Amplificare quello che funziona davvero. Meta, Google, content, dati.",
  },
]

export default function Opzione2Page() {
  return (
    <main className="relative min-h-screen bg-[#f8f6f0] text-[#1a1510]">
      {/* HERO */}
      <section className="relative isolate flex min-h-[95vh] items-end overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, #3a2838 0%, #6e3e42 28%, #a85c4a 48%, #c8785a 62%, #8e6650 78%, #2a1f1a 100%)",
            }}
          />
          <svg
            className="absolute bottom-0 left-0 h-[55%] w-full"
            viewBox="0 0 1600 500"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0,500 L0,380 Q200,340 380,320 Q500,310 600,260 L700,180 L760,140 L820,180 L880,210 Q980,240 1100,260 Q1250,275 1600,320 L1600,500 Z"
              fill="#1a1812"
            />
            <path d="M740,150 Q770,100 790,130 L810,160 L740,160 Z" fill="#e8783d" opacity="0.85" />
            <circle cx="770" cy="135" r="4" fill="#fff5dc" opacity="0.9" />
          </svg>
          <div
            className="absolute bottom-0 left-0 h-[22%] w-full"
            style={{
              background: "linear-gradient(to top, rgba(255,210,170,0.3), transparent)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
              opacity: 0.14,
              mixBlendMode: "overlay",
            }}
          />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-12 gap-8 px-6 pt-40 pb-16 md:px-12">
          <div className="col-span-12 lg:col-span-8">
            <p className="mb-8 font-sans text-[11px] tracking-[0.5em] text-white/80 uppercase">
              Studio di consulenza digitale — Catania, dal 2018
            </p>
            <h1 className="font-display text-[clamp(3.5rem,10vw,10rem)] leading-[0.9] font-bold tracking-[-0.02em] text-white">
              Un solo partner.
              <br />
              <em className="text-[#f5c590] not-italic">Infinite direzioni.</em>
            </h1>
          </div>
          <aside className="col-span-12 font-sans text-[13px] leading-relaxed text-white/85 lg:col-span-4 lg:self-end">
            <div className="border-t border-white/30 pt-5">
              <div className="grid grid-cols-2 gap-x-5 gap-y-4">
                <span className="opacity-60">Sede</span>
                <span>Via Etnea · CT</span>
                <span className="opacity-60">Clienti</span>
                <span>PMI italiane</span>
                <span className="opacity-60">Anno</span>
                <span>Dal 2018</span>
                <span className="opacity-60">Specialità</span>
                <span>Strategia, web, AI</span>
              </div>
            </div>
          </aside>
        </div>

        <div className="absolute bottom-5 left-6 font-sans text-[10px] tracking-widest text-white/60 uppercase md:left-12">
          ↳ Etna all&apos;ora blu — placeholder (qui andrà una foto vera)
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-32 md:px-12">
        <p className="mb-10 font-sans text-[11px] tracking-[0.4em] text-[#8a6d4a] uppercase">
          Cinque direzioni, un metodo
        </p>
        <div className="divide-y divide-[#1a1510]/15 border-y border-[#1a1510]/15">
          {SERVICES.map((s) => (
            <div
              key={s.n}
              className="group grid grid-cols-12 items-baseline gap-6 py-10 transition hover:bg-[#1a1510]/[0.03]"
            >
              <div className="col-span-2 font-sans text-[11px] tracking-wider text-[#8a6d4a] uppercase md:col-span-1">
                {s.n}
              </div>
              <h2 className="font-display col-span-10 text-[clamp(2.2rem,5vw,4.5rem)] leading-none font-bold tracking-tight md:col-span-4">
                {s.title}
              </h2>
              <p className="col-span-12 font-sans text-[15px] leading-relaxed text-[#4a3a2a] md:col-span-6 md:text-[17px]">
                {s.desc}
              </p>
              <div className="col-span-12 text-right text-xl text-[#8a6d4a] transition group-hover:translate-x-1 md:col-span-1">
                →
              </div>
            </div>
          ))}
        </div>

        <p className="mt-16 max-w-xl font-sans text-[13px] text-[#8a6d4a] italic">
          Zero 3D in hero. Foto reale + Playfair gigante + sidebar con meta. Differenziatore
          immediato (light + foto + tipografia) elimina il sospetto di &quot;sito
          AI-generated&quot;.
        </p>
      </section>
    </main>
  )
}
