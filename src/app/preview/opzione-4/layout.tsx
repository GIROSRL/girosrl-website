import { Playfair_Display, EB_Garamond } from "next/font/google"

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
})

const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
  display: "swap",
})

export default function Opzione4Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${playfair.variable} ${garamond.variable}`}>{children}</div>
}
