import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { MotionConfig } from "motion/react";
import "../globals.css";
import { siteConfig } from "@/lib/site";
import { locales, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/request";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { BackToTop } from "@/components/layout/BackToTop";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { SmoothScrollProvider } from "@/components/providers/SmoothScroll";
import { CopyProtection } from "@/components/accessibility/CopyProtection";
import { AccessibilityPanel } from "@/components/accessibility/AccessibilityPanel";
import { VLibrasWidget } from "@/components/accessibility/VLibras";
import { notFound } from "next/navigation";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.brand} — Instituto de Filosofia e Teologia Yorubá`,
    template: `%s | ${siteConfig.brand}`,
  },
  description:
    "Difusão da Religião Tradicional Yorubá (culto à Òrúnmílà e à Ifá). Cursos gratuitos, filosofia e teologia iorubá, festivais de Òrìṣà, Egúngún e intercâmbio cultural Brasil–Nigéria.",
  keywords: [
    "Ifá",
    "Orunmilá",
    "Isese",
    "Religião Tradicional Yorubá",
    "Cultura Yorubá",
    "Egúngún",
    "Òrìṣà",
    "Cursos de Ifá",
    "Filosofia Yorubá",
    "Teologia Yorubá",
    "Babalawo",
    "Iyanifá",
  ],
  authors: [{ name: siteConfig.brand }],
  creator: siteConfig.brand,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteConfig.url,
    siteName: siteConfig.fullName,
    title: `${siteConfig.brand} — Instituto de Filosofia e Teologia Yorubá`,
    description:
      "Difusão da Religião Tradicional Yorubá. Cursos gratuitos, filosofia e teologia iorubá e festivais.",
    images: [
      {
        url: `${siteConfig.url}/images/hero-agenda.jpeg`,
        width: 864,
        height: 1080,
        alt: "Agenda de festivais Ifá é Para Todos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brand} — Instituto de Filosofia e Teologia Yorubá`,
    description:
      "Difusão da Religião Tradicional Yorubá. Cursos gratuitos, filosofia e teologia iorubá e festivais.",
    images: [`${siteConfig.url}/images/hero-agenda.jpeg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const skipText = dict.common.skipToContent;

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-charcoal text-ivory">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold focus:text-charcoal focus:px-4 focus:py-2 focus:rounded-md"
        >
          {skipText}
        </a>
        <SmoothScrollProvider>
          <MotionConfig reducedMotion="user">
            <Navbar locale={locale} dict={dict} />
            <main id="conteudo" className="flex-1">
              {children}
            </main>
            <Footer locale={locale} dict={dict} />
          </MotionConfig>
        </SmoothScrollProvider>
        <WhatsAppFloat label={dict.a11y.whatsapp} />
        <BackToTop label={dict.a11y.backToTop} />
        <CookieBanner
          title={dict.cookie.title}
          text={dict.cookie.text}
          accept={dict.cookie.accept}
          privacy={dict.cookie.privacy}
          locale={locale}
        />
        <AccessibilityPanel
          tools={dict.a11y.tools}
          title={dict.a11y.title}
          hint={dict.a11y.hint}
          fontSize={dict.a11y.fontSize}
          decreaseFont={dict.a11y.decreaseFont}
          increaseFont={dict.a11y.increaseFont}
          contrast={dict.a11y.contrast}
          pauseAnimations={dict.a11y.pauseAnimations}
          close={dict.a11y.close}
        />
        <VLibrasWidget />
        <CopyProtection message={dict.a11y.copyProtection} />
      </body>
    </html>
  );
}
