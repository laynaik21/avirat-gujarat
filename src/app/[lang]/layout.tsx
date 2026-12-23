import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Anek_Gujarati, Hind_Vadodara } from "next/font/google";
import "../globals.css";
import { LANGS, isLang, ui } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollFX from "@/components/ScrollFX";
import LiveCards from "@/components/LiveCards";
import SwingFX from "@/components/SwingFX";
import { Latkans } from "@/components/Craft";

const anek = Anek_Gujarati({ subsets: ["gujarati", "latin"], variable: "--font-anek", display: "swap" });
const hind = Hind_Vadodara({ subsets: ["gujarati", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-hind", display: "swap" });

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const l = isLang(lang) ? lang : "gu";
  return {
    title: { default: `${ui.siteName[l]} · ${l === "gu" ? "અગ્રેસર ગુજરાત, અવિરત વિકાસ" : "Gujarat, leading and growing"}`, template: `%s · ${ui.siteName[l]}` },
    description: ui.siteTagline[l],
    alternates: { languages: { gu: "/gu", en: "/en" } },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={`${anek.variable} ${hind.variable}`}>
      <body>
        <a href="#main" className="visually-hidden">Skip to content</a>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <ScrollFX />
        <SwingFX />
        <Latkans />
        <LiveCards lang={lang} />
        <Footer lang={lang} />
      </body>
    </html>
  );
}
