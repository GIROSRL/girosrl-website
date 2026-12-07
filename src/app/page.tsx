import { Playfair_Display } from "next/font/google"
import Opzione5Page from "./preview/opzione-5/page"
import { ScrollToTop } from "@/components/common/scroll-to-top"
import { JsonLdLocalBusiness, JsonLdFaqPage } from "@/components/common/json-ld"
import { homeFaqs } from "@/content/faqs"

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair-5",
  display: "swap",
})

export default function Home() {
  return (
    <>
      <JsonLdLocalBusiness />
      <JsonLdFaqPage items={homeFaqs} />
      {/* -mt-20 md:-mt-24 cancella il pt-20/pt-24 del layout globale:
          sul resto del sito quel padding serve a non finire sotto l'Header,
          qui l'Header è nascosto e la scena vuole essere full-bleed. */}
      <main id="main" className={`${playfair.variable} -mt-20 md:-mt-24`}>
        <Opzione5Page />
      </main>
      <ScrollToTop />
    </>
  )
}
