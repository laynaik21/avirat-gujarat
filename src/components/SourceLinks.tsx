import type { Lang } from "@/lib/i18n";
import { SOURCES } from "@/content/timeMachine";

/** A source line: each government document by name, linked where we have its address. */
export default function SourceLinks({ lang, items }: { lang: Lang; items: { src: string; ref?: string }[] }) {
  return (
    <span className="src">
      {items.map((it, i) => {
        const s = SOURCES[it.src];
        if (!s) return null;
        return (
          <span key={`${it.src}-${i}`}>
            {i > 0 ? "; " : ""}
            {s.url ? (
              <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name[lang]}</a>
            ) : (
              s.name[lang]
            )}
            {it.ref ? `, ${it.ref}` : ""}
          </span>
        );
      })}
    </span>
  );
}
