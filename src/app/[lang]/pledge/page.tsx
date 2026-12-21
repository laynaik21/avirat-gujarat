import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, isLang } from "@/lib/i18n";
import PledgeSection from "@/components/PledgeSection";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "en" ? "Take the pledge" : "સંકલ્પ લો" };
}

export default async function PledgePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <PledgeSection lang={lang} />;
}
