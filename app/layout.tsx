import type { Metadata } from "next";
import { Barlow_Semi_Condensed, Inter } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsappFab } from "@/components/whatsapp-fab";
import { site, siteOrigin, whatsappNumber } from "@/lib/site";
import "./globals.css";

const display = Barlow_Semi_Condensed({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  alternates: {
    canonical: "./",
  },
  title: {
    default: `${site.name} · ${site.location}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} · ${site.location}`,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "es_NI",
    type: "website",
    images: [
      {
        url: "/images/EmpleadosTodos2.jpeg",
        alt: `Equipo de ${site.name} en ${site.location}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.location}`,
    description: site.description,
    images: ["/images/EmpleadosTodos2.jpeg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const origin = siteOrigin();
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Taller de ${site.name}`,
    description: site.description,
    url: origin,
    foundingDate: String(site.foundedYear),
    founder: {
      "@type": "Person",
      name: site.founder,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: "Masaya",
      addressCountry: "NI",
    },
    ...(whatsappNumber.trim() ? { telephone: whatsappNumber.trim() } : {}),
  };

  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido" className="flex flex-1 flex-col">
          {children}
        </main>
        <SiteFooter />
        <WhatsappFab />
      </body>
    </html>
  );
}
