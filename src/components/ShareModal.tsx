"use client";

import { useEffect, useMemo, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { shareBlob } from "@/lib/shareCard";

export default function ShareModal({ lang, blob, text, link, onClose }: { lang: Lang; blob: Blob; text: string; link: string; onClose: () => void }) {
  const gu = lang === "gu";
  const [note, setNote] = useState("");
  const url = useMemo(() => URL.createObjectURL(blob), [blob]);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);
  const full = `${text} ${link}`;
  return (
    <div className="overlay" role="presentation" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="share-title">
        <div className="row-between" style={{ alignItems: "center" }}>
          <h2 id="share-title" className="h3">{gu ? "તમારું કાર્ડ તૈયાર છે" : "Your card is ready"}</h2>
          <button type="button" className="btn btn-ghost" style={{ padding: "8px 14px" }} onClick={onClose}>{gu ? "બંધ" : "Close"}</button>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- a local blob preview */}
        {url && <img src={url} alt={gu ? "શેર કાર્ડનું પૂર્વદર્શન" : "Share card preview"} className="share-preview" />}
        <button
          className="btn btn-saffron"
          onClick={async () => {
            const r = await shareBlob(blob, full);
            if (r === "unsupported") setNote(gu ? "આ ઉપકરણ પર સીધું શેર થતું નથી: કાર્ડ ડાઉનલોડ કરી WhatsApp સ્ટેટસ કે Instagram સ્ટોરીમાં મૂકો." : "Direct sharing isn't supported here: download the card and post it to your WhatsApp status or Instagram story.");
          }}
        >
          {gu ? "શેર કરો" : "Share"}
        </button>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <a className="btn btn-green" href={`https://wa.me/?text=${encodeURIComponent(full)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          {url && <a className="btn btn-ghost" href={url} download="avirat-gujarat.png">{gu ? "ડાઉનલોડ" : "Download"}</a>}
        </div>
        {note && <p className="small muted" style={{ margin: 0 }}>{note}</p>}
      </div>
    </div>
  );
}
