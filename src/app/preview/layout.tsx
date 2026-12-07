import type { Metadata } from "next"
import { PreviewNav } from "./_preview-nav"

export const metadata: Metadata = {
  title: "Preview — 3 opzioni hero",
  robots: { index: false, follow: false },
}

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <PreviewNav />
      {children}
    </div>
  )
}
