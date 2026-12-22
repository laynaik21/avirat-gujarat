"use client";

/** Draws a 1080×1920 story-size share card on a canvas and returns it as a PNG blob. */

type CardInput = {
  eyebrow: string;
  headline: string;
  big: string;
  bigLabel: string;
  name: string;
  district: string;
  cta: string;
  url: string;
  accent?: string;
  /** optional ring chart drawn beside the name, e.g. a budget split */
  donut?: { color: string; value: number }[];
};

function fontVar(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number, maxLines = 4) {
  const words = text.split(/\s+/);
  let line = "";
  let lines = 0;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, y);
      y += lh;
      line = w;
      if (++lines >= maxLines - 1) break;
    } else line = test;
  }
  if (line) ctx.fillText(line, x, y);
  return y + lh;
}

export async function drawShareCard(c: CardInput): Promise<Blob> {
  await document.fonts.ready;
  const head = fontVar("--font-anek", "sans-serif");
  const body = fontVar("--font-hind", "sans-serif");
  const W = 1080, H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const accent = c.accent || "#E8900C";

  ctx.fillStyle = "#2A1B12";
  ctx.fillRect(0, 0, W, H);
  // colour band
  ["#E8900C", "#B23A1E", "#1E5E52", "#5B1F2B"].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect((W / 4) * i, 0, W / 4, 24);
    ctx.fillRect((W / 4) * i, H - 24, W / 4, 24);
  });
  // logo
  ctx.fillStyle = "#E8900C";
  ctx.beginPath();
  ctx.roundRect(90, 110, 96, 96, 22);
  ctx.fill();
  ctx.fillStyle = "#2A1B12";
  ctx.font = `800 58px ${head}`;
  ctx.textAlign = "center";
  ctx.fillText("અ", 138, 180);
  ctx.textAlign = "left";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 50px ${head}`;
  ctx.fillText("અવિરત ગુજરાત", 212, 172);

  ctx.fillStyle = "#F2B65A";
  ctx.font = `600 38px ${body}`;
  ctx.fillText(c.eyebrow.toUpperCase(), 90, 380);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 72px ${head}`;
  let y = wrap(ctx, c.headline, 90, 480, 900, 96, 4);

  // big result box
  y += 40;
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.beginPath();
  ctx.roundRect(90, y, 900, 420, 36);
  ctx.fill();
  ctx.fillStyle = accent;
  ctx.font = `800 190px ${head}`;
  ctx.fillText(c.big, 140, y + 230);
  ctx.fillStyle = "#F3E7D3";
  ctx.font = `500 44px ${body}`;
  wrap(ctx, c.bigLabel, 140, y + 320, 800, 58, 2);
  y += 520;

  if (c.donut?.length) {
    const total = c.donut.reduce((a, d) => a + d.value, 0) || 1;
    const cx = W - 250, cy = y + 120, r = 120;
    let start = -Math.PI / 2;
    ctx.lineWidth = 64;
    for (const d of c.donut) {
      const end = start + (d.value / total) * Math.PI * 2;
      ctx.strokeStyle = d.color;
      ctx.beginPath();
      ctx.arc(cx, cy, r, start, end);
      ctx.stroke();
      start = end;
    }
  }
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 60px ${head}`;
  ctx.fillText(c.name, 90, y + 40);
  ctx.fillStyle = "#D9C9B4";
  ctx.font = `500 42px ${body}`;
  ctx.fillText(c.district, 90, y + 110);

  // CTA
  ctx.fillStyle = "#E8900C";
  ctx.beginPath();
  ctx.roundRect(90, H - 330, 900, 150, 75);
  ctx.fill();
  ctx.fillStyle = "#2A1B12";
  ctx.font = `800 54px ${head}`;
  ctx.textAlign = "center";
  ctx.fillText(c.cta, W / 2, H - 237);
  ctx.fillStyle = "#D9C9B4";
  ctx.font = `500 34px ${body}`;
  ctx.fillText(c.url, W / 2, H - 110);
  ctx.textAlign = "left";

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b!), "image/png"));
}

export async function shareBlob(blob: Blob, text: string, filename = "avirat-gujarat.png") {
  const file = new File([blob], filename, { type: "image/png" });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file], text });
      return "shared";
    } catch {
      return "cancelled";
    }
  }
  return "unsupported";
}
