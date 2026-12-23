import Link from "next/link";
import { type Lang, ui } from "@/lib/i18n";
import { pillars } from "@/content/pillars";
import { Skyline } from "@/components/Craft";

export default function Footer({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  return (
    <>
    <Skyline label={gu ? "જળરંગમાં ગુજરાતની ક્ષિતિજ: લક્ષ્મી વિલાસ, રાણકી વાવ, મહાત્મા મંદિર, અટલ બ્રિજ અને નર્મદા પર સ્ટેચ્યુ ઓફ યુનિટી" : "Gujarat's skyline in watercolour: Laxmi Vilas, Rani ki Vav, Mahatma Mandir, Atal Bridge and the Statue of Unity on the Narmada"} />
    <footer className="site-footer">

      <div className="band" style={{ height: 8 }} aria-hidden="true" />
      <div className="wrap footer-grid">
        <div className="stack" style={{ maxWidth: 380 }}>
          <b className="h3">{ui.siteName[lang]}</b>
          <span className="small" style={{ color: "var(--on-dark-2)" }}>{ui.siteTagline[lang]}</span>
          <span className="small" style={{ color: "var(--on-dark-2)" }}>{gu ? "[પ્રકાશક અને સંપર્ક]" : "[Publisher and contact]"}</span>
        </div>
        <div className="footer-cols">
          <div>
            <b>{gu ? "શોધો" : "Explore"}</b>
            {pillars.map((p) => (
              <Link key={p.slug} href={`/${lang}/pillars/${p.slug}`}>{p.short[lang]}</Link>
            ))}
          </div>
          <div>
            <b>{gu ? "ભાગ લો" : "Take part"}</b>
            <Link href={`/${lang}/districts`}>{ui.navDistricts[lang]}</Link>
            <Link href={`/${lang}/play`}>{gu ? "અંદાજ લગાવો" : "Guess the number"}</Link>
            <Link href={`/${lang}/pledge`}>{gu ? "સંકલ્પ લો" : "Take the pledge"}</Link>
          </div>
          <div>
            <b>{gu ? "જોડાઓ" : "Follow"}</b>
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="wrap credits">
        {gu ? "ફોટો: " : "Photos: "}Unsplash — Hardik Joshi, Vivek Doshi, jaikishan patel, Romi Kalathiya, Divam Suthar, Samir Arora, Tanusree Mitra, Isha Ralhan, Salil, Karan Suthar, Kunj Patel, Akhil Pawar, Yash Gundaraniya, Axn photography, Hari Nandakumar, Priyansh Patidar, Kingsley Jebaraj.{" "}
        {gu ? "બધા આંકડા: સરકારી સ્ત્રોતો, દરેક આંકડા સાથે તેનો સ્ત્રોત." : "All figures: official government sources, named beside each number."}
      </div>
    </footer>
    </>
  );
}
