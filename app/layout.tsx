import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { FluidParticlesBackground } from "@/components/ui/fluid-particles-background";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

const siteUrl = "https://amdigital.it";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AM Digital | Studio Creativo — Web Design & Development",
    template: "%s | AM Digital",
  },
  description:
    "Studio creativo specializzato in web development, UI/UX design e branding. Alessio Marcelli trasforma idee in esperienze digitali memorabili. Primo confronto gratuito.",
  keywords: [
    "web development",
    "UI/UX design",
    "branding",
    "product design",
    "studio digitale",
    "Alessio Marcelli",
    "AM Digital",
    "Next.js",
    "React",
    "Italia",
  ],
  authors: [{ name: "Alessio Marcelli", url: siteUrl }],
  creator: "Alessio Marcelli",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: siteUrl,
    siteName: "AM Digital",
    title: "AM Digital | Studio Creativo — Web Design & Development",
    description:
      "Studio creativo specializzato in web development, UI/UX design e branding. Trasformo idee in esperienze digitali memorabili.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "AM Digital — Studio Creativo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AM Digital | Studio Creativo",
    description:
      "Web development, UI/UX design e branding. Alessio Marcelli.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Alessio Marcelli",
      url: siteUrl,
      email: "alessio.marcelli@si-net.it",
      jobTitle: "Digital Designer & Web Developer",
      description:
        "Studio creativo specializzato in web development, UI/UX design, branding e product design.",
      knowsAbout: [
        "Web Development",
        "UI/UX Design",
        "Branding",
        "Product Design",
        "Next.js",
        "React",
        "TypeScript",
      ],
      address: {
        "@type": "PostalAddress",
        addressCountry: "IT",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "AM Digital",
      description: "Portfolio e studio creativo di Alessio Marcelli",
      author: { "@id": `${siteUrl}/#person` },
      inLanguage: "it-IT",
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Quanto costa un progetto?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ogni progetto è diverso. I prezzi partono da €800 per landing page semplici fino a budget più ampi per prodotti digitali complessi. Dopo un primo confronto gratuito preparo un preventivo su misura.",
          },
        },
        {
          "@type": "Question",
          name: "Quanto tempo ci vuole per consegnare un sito?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Una landing page richiede 1–2 settimane. Un sito istituzionale completo 3–5 settimane. Un prodotto digitale completo può richiedere 2–3 mesi.",
          },
        },
        {
          "@type": "Question",
          name: "Lavori anche con clienti fuori dall'Italia?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sì. Lavoro da remoto con clienti in tutta Europa. Le riunioni si tengono via video call. La lingua di lavoro può essere italiano o inglese.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it" className={`${geist.variable} h-full antialiased dark`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <FluidParticlesBackground fixed />
        {children}
      </body>
    </html>
  );
}
