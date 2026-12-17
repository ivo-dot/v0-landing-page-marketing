import type { Metadata } from "next"
import Home2026 from "@/components/home-2026"
import "./home.css"

// Home 2026 (maqueta B v14). La home anterior queda en components/didakto-redesign.tsx sin uso.
export const metadata: Metadata = {
  title: { absolute: "Didakto | Generación de demanda B2B · El crecimiento se diseña" },
  description:
    "Especialistas en generación de demanda B2B. Conectamos campañas, creatividad, datos, CRM y tecnología en un único sistema de adquisición que genera oportunidades comerciales medibles.",
  alternates: { canonical: "https://didaktomarketing.com" },
  openGraph: {
    title: "Didakto | El crecimiento se diseña",
    description: "Especialistas en generación de demanda B2B: campañas, datos, CRM y tecnología en un único sistema de adquisición.",
    url: "https://didaktomarketing.com",
    type: "website",
    locale: "es_AR",
    siteName: "Didakto Marketing",
    images: [{ url: "/fondo-verde.png", width: 1200, height: 630 }],
  },
}

export default function HomePage() {
  return <Home2026 />
}
