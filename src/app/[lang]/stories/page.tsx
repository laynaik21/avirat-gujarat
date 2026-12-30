import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, isLang } from "@/lib/i18n";
import StoriesHub from "@/components/StoriesHub";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return lang === "en"
    ? { title: "Success stories", description: "Research papers, white papers and case studies on Gujarat's growth since 2001, by department." }
    : { title: "સફળતાની વાતો", description: "2001 થી ગુજરાતના વિકાસ પર સંશોધન પત્રો, શ્વેત પત્રો અને કેસ સ્ટડી, વિભાગ પ્રમાણે." };
}

export default async function StoriesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const gu = lang === "gu";
  return (
    <section className="section">
      <div className="wrap stack-lg">
        <div className="stack" style={{ maxWidth: 760 }}>
          <nav aria-label="Breadcrumb" className="small muted">
            <Link href={`/${lang}`}>{gu ? "હોમ" : "Home"}</Link> › {gu ? "સફળતાની વાતો" : "Success stories"}
          </nav>
          <span className="eyebrow">{gu ? "જ્ઞાન કેન્દ્ર" : "Knowledge hub"}</span>
          <h1 className="h2">{gu ? "સફળતાની વાતો" : "Success stories"}</h1>
          <p className="lead">
            {gu
              ? "સંશોધન પત્રો, શ્વેત પત્રો અને કેસ સ્ટડી: વિકાસ કેવી રીતે થયો તેની ઊંડી વાત. દરેક સાથે તેનો સ્ત્રોત અને પ્રકાશક."
              : "Research papers, white papers and case studies: the deeper story of how the growth happened. Each names its source and publisher."}
          </p>
        </div>
        <StoriesHub lang={lang} />
      </div>
    </section>
  );
}
