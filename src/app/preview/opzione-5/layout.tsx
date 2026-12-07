import { Playfair_Display } from "next/font/google"

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair-5",
  display: "swap",
})

export default function Opzione5Layout({ children }: { children: React.ReactNode }) {
  return <div className={playfair.variable}>{children}</div>
}
