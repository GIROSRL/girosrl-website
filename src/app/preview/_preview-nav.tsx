"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const OPTIONS = [
  { href: "/preview/opzione-1", label: "01 · Orbit light + materiali" },
  { href: "/preview/opzione-2", label: "02 · Editoriale no-3D" },
  { href: "/preview/opzione-3", label: "03 · Banco artigiano" },
  { href: "/preview/opzione-4", label: "04 · Specimen" },
  { href: "/preview/opzione-5", label: "05 · Viaggio particelle" },
]

export function PreviewNav() {
  const pathname = usePathname()
  return (
    <div className="pointer-events-none fixed top-[88px] left-1/2 z-[70] -translate-x-1/2">
      <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-black/15 bg-white/90 px-1.5 py-1.5 shadow-xl backdrop-blur">
        {OPTIONS.map((o) => {
          const active = pathname === o.href
          return (
            <Link
              key={o.href}
              href={o.href}
              className={`rounded-full px-4 py-1.5 text-[11px] font-medium transition ${
                active
                  ? "bg-[#1a1510] text-white"
                  : "text-[#1a1510]/70 hover:bg-black/5 hover:text-[#1a1510]"
              }`}
            >
              {o.label}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
