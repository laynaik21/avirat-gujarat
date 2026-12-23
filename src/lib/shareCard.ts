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
  /** optional map of Gujarat with the player's placed stickers, e.g. the match game */
  map?: { w: number; h: number; shapes: { d: string; fill?: string }[]; stickers: { x: number; y: number; image: string }[] };
};

const loadImg = (src: string) =>
  new Promise<HTMLImageElement | null>((res) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = src;
  });

/** Draws the Gujarat outline with coloured districts and round sticker chips on them, fitted into the box. */
async function drawMap(ctx: CanvasRenderingContext2D, m: NonNullable<CardInput["map"]>, bx: number, by: number, bw: number, bh: number) {
  const k = Math.min(bw / m.w, bh / m.h);
  const ox = bx + (bw - m.w * k) / 2, oy = by + (bh - m.h * k) / 2;
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(k, k);
  ctx.lineJoin = "round";
  for (const sh of m.shapes) {
    const path = new Path2D(sh.d);
    ctx.fillStyle = sh.fill || "#EBD9BB";
    ctx.fill(path);
    ctx.strokeStyle = "#2A1B12";
    ctx.lineWidth = 1.2 / k;
    ctx.stroke(path);
  }
  ctx.restore();
  const imgs = await Promise.all(m.stickers.map((s) => loadImg(s.image)));
  const r = 44;
  m.stickers.forEach((s, i) => {
    const cx = ox + s.x * k, cy = oy + s.y * k;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.45)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    const im = imgs[i];
    if (im) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = "#FAF3E6";
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      const sc = Math.min((r * 2) / im.width, (r * 2) / im.height) * 1.05;
      ctx.drawImage(im, cx - (im.width * sc) / 2, cy - (im.height * sc) / 2, im.width * sc, im.height * sc);
      ctx.restore();
    }
  });
}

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

/** The invite at the foot of a card. A picture can't be tapped, so no button: an ornamental rule, the invitation, and the address to type. */
function drawInvite(ctx: CanvasRenderingContext2D, cta: string, url: string, W: number, H: number, head: string, body: string) {
  const y = H - 250;
  ctx.strokeStyle = "rgba(242,182,90,0.6)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(160, y);
  ctx.lineTo(W / 2 - 22, y);
  ctx.moveTo(W / 2 + 22, y);
  ctx.lineTo(W - 160, y);
  ctx.stroke();
  ctx.fillStyle = "#F2B65A";
  ctx.beginPath();
  ctx.moveTo(W / 2, y - 11);
  ctx.lineTo(W / 2 + 11, y);
  ctx.lineTo(W / 2, y + 11);
  ctx.lineTo(W / 2 - 11, y);
  ctx.closePath();
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = "#F2B65A";
  ctx.font = `700 46px ${head}`;
  ctx.fillText(cta.replace(/\s*[→➜>]+\s*$/, ""), W / 2, y + 85);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `600 40px ${body}`;
  ctx.fillText(url.split("?")[0], W / 2, y + 148);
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

  if (c.map) {
    // compact layout: headline, a slim score strip, then the player's own map
    ctx.fillStyle = "#F2B65A";
    ctx.font = `600 36px ${body}`;
    ctx.fillText(c.eyebrow.toUpperCase(), 90, 320);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `800 66px ${head}`;
    wrap(ctx, c.headline, 90, 405, 900, 84, 2);
    const sy = 540;
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath();
    ctx.roundRect(90, sy, 900, 200, 32);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.font = `800 140px ${head}`;
    ctx.fillText(c.big, 130, sy + 150);
    const bw = ctx.measureText(c.big).width;
    ctx.fillStyle = "#F3E7D3";
    ctx.font = `500 40px ${body}`;
    wrap(ctx, c.bigLabel, 130 + bw + 40, sy + 88, 900 - bw - 110, 52, 3);
    await drawMap(ctx, c.map, 70, 770, 940, 730);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `800 56px ${head}`;
    ctx.fillText(c.name, 90, 1560);
    ctx.fillStyle = "#D9C9B4";
    ctx.font = `500 38px ${body}`;
    ctx.fillText(c.district, 90, 1612);
    drawInvite(ctx, c.cta, c.url, W, H, head, body);
    ctx.textAlign = "left";
    ctx.textAlign = "left";
    return new Promise((resolve) => canvas.toBlob((b) => resolve(b!), "image/png"));
  }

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
  drawInvite(ctx, c.cta, c.url, W, H, head, body);
  ctx.textAlign = "left";
  ctx.textAlign = "left";

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b!), "image/png"));
}

export async function shareBlob(blob: Blob | Blob[], text: string, filename = "avirat-gujarat.png") {
  const list = Array.isArray(blob) ? blob : [blob];
  const files = list.map((b, i) => new File([b], i ? filename.replace(".png", `-${i + 1}.png`) : filename, { type: "image/png" }));
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare?.({ files })) {
    try {
      await nav.share({ files, text });
      return "shared";
    } catch {
      return "cancelled";
    }
  }
  return "unsupported";
}

type BingoCardInput = {
  eyebrow: string;
  title: string;
  count: string;
  countLabel: string;
  size: number;
  cells: { label: string; ticked: boolean; image?: string }[];
  lines: number[][];
  name: string;
  district: string;
  cta: string;
  url: string;
};

function centeredLines(ctx: CanvasRenderingContext2D, text: string, maxW: number, maxLines: number) {
  const words = text.split(/\s+/);
  const out: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      out.push(line);
      line = w;
    } else line = test;
  }
  if (line) out.push(line);
  if (out.length > maxLines) {
    out.length = maxLines;
    out[maxLines - 1] = `${out[maxLines - 1]}…`;
  }
  return out;
}

/** A 1080×1920 story card of a bingo grid with the ticked squares filled. */
export async function drawBingoCard(c: BingoCardInput): Promise<Blob> {
  await document.fonts.ready;
  const head = fontVar("--font-anek", "sans-serif");
  const body = fontVar("--font-hind", "sans-serif");
  const W = 1080, H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#2A1B12";
  ctx.fillRect(0, 0, W, H);
  ["#E8900C", "#B23A1E", "#1E5E52", "#5B1F2B"].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect((W / 4) * i, 0, W / 4, 24);
    ctx.fillRect((W / 4) * i, H - 24, W / 4, 24);
  });
  ctx.fillStyle = "#E8900C";
  ctx.beginPath();
  ctx.roundRect(90, 100, 88, 88, 20);
  ctx.fill();
  ctx.fillStyle = "#2A1B12";
  ctx.font = `800 54px ${head}`;
  ctx.textAlign = "center";
  ctx.fillText("અ", 134, 165);
  ctx.textAlign = "left";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 46px ${head}`;
  ctx.fillText("અવિરત ગુજરાત", 198, 160);

  ctx.fillStyle = "#F2B65A";
  ctx.font = `600 34px ${body}`;
  ctx.fillText(c.eyebrow, 90, 290);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 66px ${head}`;
  ctx.fillText(c.title, 90, 370);

  ctx.fillStyle = "#E8900C";
  ctx.font = `800 120px ${head}`;
  ctx.fillText(c.count, 90, 520);
  const countW = ctx.measureText(c.count).width;
  ctx.fillStyle = "#F3E7D3";
  ctx.font = `500 38px ${body}`;
  centeredLines(ctx, c.countLabel, 900 - countW - 40, 2).forEach((l, i) => ctx.fillText(l, 90 + countW + 34, 462 + i * 50));

  // grid: photo tiles; unticked ones in grey, ticked ones in colour with a stamp, bingo lines in terracotta
  const gx = 110, gy = 580, gw = 860, gap = 10;
  const cell = (gw - gap * (c.size - 1)) / c.size;
  const fs = c.size === 5 ? 22 : c.size === 4 ? 27 : 34;
  const inLine = new Set(c.lines.flat());
  const imgs = await Promise.all(
    c.cells.map(
      (cl) =>
        new Promise<HTMLImageElement | null>((res) => {
          if (!cl.image) return res(null);
          const im = new Image();
          im.onload = () => res(im);
          im.onerror = () => res(null);
          im.src = cl.image;
        }),
    ),
  );
  c.cells.forEach((cl, i) => {
    const x = gx + (i % c.size) * (cell + gap);
    const y = gy + Math.floor(i / c.size) * (cell + gap);
    const line = cl.ticked && inLine.has(i);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, cell, cell, 14);
    ctx.clip();
    const im = imgs[i];
    if (im) {
      ctx.filter = cl.ticked ? "none" : "grayscale(1) brightness(0.55)";
      ctx.drawImage(im, x, y, cell, cell);
      ctx.filter = "none";
    } else {
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(x, y, cell, cell);
    }
    const g = ctx.createLinearGradient(0, y + cell * 0.45, 0, y + cell);
    g.addColorStop(0, "rgba(26,15,8,0)");
    g.addColorStop(1, "rgba(26,15,8,0.9)");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, cell, cell);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `800 ${fs}px ${head}`;
    const ls = centeredLines(ctx, cl.label, cell - 16, 2);
    const lh = fs * 1.15;
    ls.forEach((l, k) => ctx.fillText(l, x + 8, y + cell - 10 - (ls.length - 1 - k) * lh));
    ctx.restore();
    if (cl.ticked) {
      ctx.strokeStyle = line ? "#B23A1E" : "#E8900C";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.roundRect(x + 3.5, y + 3.5, cell - 7, cell - 7, 12);
      ctx.stroke();
      ctx.save();
      ctx.translate(x + cell - 34, y + 28);
      ctx.rotate(-0.2);
      ctx.fillStyle = line ? "#B23A1E" : "#E8900C";
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-26, -16, 52, 32, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = line ? "#FFFFFF" : "#2A1B12";
      ctx.font = `800 24px ${head}`;
      ctx.textAlign = "center";
      ctx.fillText("✓", 0, 9);
      ctx.restore();
    }
  });

  const gridBottom = gy + gw;
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 54px ${head}`;
  ctx.fillText(c.name, 90, gridBottom + 80);
  ctx.fillStyle = "#D9C9B4";
  ctx.font = `500 38px ${body}`;
  ctx.fillText(c.district, 90, gridBottom + 135);

  drawInvite(ctx, c.cta, c.url, W, H, head, body);
  ctx.textAlign = "left";
  ctx.textAlign = "left";

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b!), "image/png"));
}

type PassportCardInput = {
  eyebrow: string;
  title: string;
  count: string;
  countLabel: string;
  stamps: { name: string; ink: string; earned: boolean; image: string }[];
  badge?: string;
  name: string;
  district: string;
  cta: string;
  url: string;
};

/** A 1080×1920 story card of the passport: every district as a stamp slot, earned ones inked in. */
export async function drawPassportCard(c: PassportCardInput): Promise<Blob> {
  await document.fonts.ready;
  const head = fontVar("--font-anek", "sans-serif");
  const body = fontVar("--font-hind", "sans-serif");
  const W = 1080, H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // maroon passport cover with a faint jaali border
  ctx.fillStyle = "#4A1822";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(242,182,90,0.55)";
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(54, 54, W - 108, H - 108);

  ctx.textAlign = "center";
  ctx.fillStyle = "#F2B65A";
  ctx.font = `600 34px ${body}`;
  ctx.fillText(c.eyebrow, W / 2, 150);
  ctx.font = `800 70px ${head}`;
  ctx.fillText(c.title, W / 2, 240);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 132px ${head}`;
  ctx.fillText(c.count, W / 2, 400);
  ctx.fillStyle = "#F3E7D3";
  ctx.font = `500 38px ${body}`;
  ctx.fillText(c.countLabel, W / 2, 462);
  if (c.badge) {
    ctx.font = `800 34px ${head}`;
    const bw = ctx.measureText(c.badge).width + 60;
    ctx.fillStyle = "#E8900C";
    ctx.beginPath();
    ctx.roundRect(W / 2 - bw / 2, 492, bw, 58, 29);
    ctx.fill();
    ctx.fillStyle = "#2A1B12";
    ctx.fillText(c.badge, W / 2, 532);
  }

  // stamp grid on a cream page
  const cols = 7, gap = 14, px = 80, py = 590, pw = W - 160;
  const rows = Math.ceil(c.stamps.length / cols);
  const d = (pw - 60 - gap * (cols - 1)) / cols;
  const rowH = d + 38;
  ctx.fillStyle = "#FAF3E6";
  ctx.beginPath();
  ctx.roundRect(px, py, pw, rows * rowH + 50, 26);
  ctx.fill();
  const imgs = await Promise.all(
    c.stamps.map(
      (s) =>
        new Promise<HTMLImageElement | null>((res) => {
          if (!s.earned) return res(null);
          const im = new Image();
          im.onload = () => res(im);
          im.onerror = () => res(null);
          im.src = s.image;
        }),
    ),
  );
  c.stamps.forEach((s, i) => {
    const cx = px + 30 + (i % cols) * (d + gap) + d / 2;
    const cy = py + 30 + Math.floor(i / cols) * rowH + d / 2;
    const r = d / 2;
    if (s.earned) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(((i * 37) % 15 - 7) * (Math.PI / 180));
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.66, 0, Math.PI * 2);
      ctx.save();
      ctx.clip();
      const im = imgs[i];
      if (im) {
        const sc = Math.max((r * 1.32) / im.width, (r * 1.32) / im.height);
        ctx.filter = "grayscale(1) contrast(1.15)";
        ctx.drawImage(im, -im.width * sc / 2, -im.height * sc / 2, im.width * sc, im.height * sc);
        ctx.filter = "none";
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = s.ink;
        ctx.fillRect(-r, -r, d, d);
        ctx.globalCompositeOperation = "source-over";
      }
      ctx.restore();
      ctx.strokeStyle = s.ink;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, r - 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, r - 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = s.ink;
    } else {
      ctx.setLineDash([7, 7]);
      ctx.strokeStyle = "rgba(42,27,18,0.3)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r - 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(42,27,18,0.25)";
      ctx.font = `800 40px ${head}`;
      ctx.fillText("?", cx, cy + 14);
      ctx.fillStyle = "rgba(42,27,18,0.45)";
    }
    ctx.font = `${s.earned ? 800 : 600} 19px ${head}`;
    const label = centeredLines(ctx, s.name, d + gap - 4, 1)[0];
    ctx.fillText(label, cx, cy + r + 28);
  });

  const gridBottom = py + rows * rowH + 50;
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 54px ${head}`;
  ctx.fillText(c.name, W / 2, gridBottom + 90);
  ctx.fillStyle = "#D9C9B4";
  ctx.font = `500 36px ${body}`;
  ctx.fillText(c.district, W / 2, gridBottom + 140);

  drawInvite(ctx, c.cta, c.url, W, H, head, body);
  ctx.textAlign = "left";
  ctx.textAlign = "left";

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b!), "image/png"));
}

type PassportMapCardInput = {
  eyebrow: string;
  title: string;
  count: string;
  countLabel: string;
  map: { w: number; h: number; shapes: { d: string; cx: number; cy: number; fill?: string; home?: boolean; label?: string }[]; pins: { x: number; y: number; fill?: string; home?: boolean; ring: string; label?: string }[] };
  legend: { label: string; ink: string }[];
  name: string;
  district: string;
  cta: string;
  url: string;
};

/** Page two of the passport story card: the player's Gujarat map with stamped districts inked in. */
export async function drawPassportMapCard(c: PassportMapCardInput): Promise<Blob> {
  await document.fonts.ready;
  const head = fontVar("--font-anek", "sans-serif");
  const body = fontVar("--font-hind", "sans-serif");
  const W = 1080, H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#4A1822";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(242,182,90,0.55)";
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(54, 54, W - 108, H - 108);

  ctx.textAlign = "center";
  ctx.fillStyle = "#F2B65A";
  ctx.font = `600 34px ${body}`;
  ctx.fillText(c.eyebrow, W / 2, 150);
  ctx.font = `800 70px ${head}`;
  ctx.fillText(c.title, W / 2, 240);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 96px ${head}`;
  ctx.fillText(c.count, W / 2, 360);
  ctx.fillStyle = "#F3E7D3";
  ctx.font = `500 38px ${body}`;
  ctx.fillText(c.countLabel, W / 2, 420);

  // cream page holding the map
  const px = 80, py = 470, pw = W - 160, ph = 980;
  ctx.fillStyle = "#FAF3E6";
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 26);
  ctx.fill();
  const m = c.map;
  const bx = px + 16, by = py + 20, bw = pw - 32, bh = ph - 150;
  const k = Math.min(bw / m.w, bh / m.h);
  const ox = bx + (bw - m.w * k) / 2, oy = by + (bh - m.h * k) / 2;
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(k, k);
  ctx.lineJoin = "round";
  for (const sh of m.shapes) {
    const path = new Path2D(sh.d);
    ctx.fillStyle = sh.fill || "#EADFCB";
    ctx.fill(path);
    ctx.strokeStyle = "#FAF3E6";
    ctx.lineWidth = 2.5;
    ctx.stroke(path);
  }
  for (const sh of m.shapes.filter((x) => x.home)) {
    ctx.strokeStyle = "#E8900C";
    ctx.lineWidth = 6;
    ctx.stroke(new Path2D(sh.d));
  }
  for (const p of m.pins) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 17, 0, Math.PI * 2);
    ctx.fillStyle = p.fill || "#FAF3E6";
    ctx.fill();
    ctx.strokeStyle = p.home ? "#E8900C" : p.ring;
    ctx.lineWidth = p.home ? 6 : 3.5;
    ctx.stroke();
  }
  ctx.restore();
  // ticks and names on stamped districts, drawn at card scale so they stay readable
  ctx.textAlign = "center";
  const marks = [...m.shapes.map((sh) => ({ x: sh.cx, y: sh.cy, label: sh.label })), ...m.pins.map((p) => ({ x: p.x, y: p.y, label: p.label }))];
  for (const mk of marks) {
    if (!mk.label) continue;
    const x = ox + mk.x * k, y = oy + mk.y * k;
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `800 30px ${head}`;
    ctx.fillText("✓", x, y + 4);
    ctx.font = `700 20px ${body}`;
    ctx.lineWidth = 5;
    ctx.strokeStyle = "rgba(42,27,18,0.75)";
    ctx.strokeText(mk.label, x, y + 30);
    ctx.fillText(mk.label, x, y + 30);
  }
  // region legend along the foot of the page
  ctx.font = `600 26px ${body}`;
  const items = c.legend.map((l) => ({ ...l, w: ctx.measureText(l.label).width + 44 }));
  const rows: (typeof items)[] = [[]];
  let rw = 0;
  for (const it of items) {
    if (rw + it.w > pw - 60 && rows[rows.length - 1].length) { rows.push([]); rw = 0; }
    rows[rows.length - 1].push(it);
    rw += it.w + 22;
  }
  ctx.textAlign = "left";
  rows.forEach((row, ri) => {
    const total = row.reduce((a, b) => a + b.w, 0) + (row.length - 1) * 22;
    let lx = W / 2 - total / 2;
    const ly = py + ph - 40 - (rows.length - 1 - ri) * 42;
    for (const it of row) {
      ctx.fillStyle = it.ink;
      ctx.beginPath();
      ctx.arc(lx + 12, ly - 9, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#43271a";
      ctx.fillText(it.label, lx + 32, ly);
      lx += it.w + 22;
    }
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 54px ${head}`;
  ctx.fillText(c.name, W / 2, py + ph + 85);
  ctx.fillStyle = "#D9C9B4";
  ctx.font = `500 38px ${body}`;
  ctx.fillText(c.district, W / 2, py + ph + 138);

  drawInvite(ctx, c.cta, c.url, W, H, head, body);
  ctx.textAlign = "left";
  ctx.textAlign = "left";

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b!), "image/png"));
}

/** Joins two story pages into one open-passport picture: a cover edge, both pages, and a shaded spine between them. */
export async function mergeSpread(left: Blob, right: Blob): Promise<Blob> {
  const [a, b] = await Promise.all([left, right].map((bl) => createImageBitmap(bl)));
  const pad = 46, gap = 0;
  const W = a.width + b.width + gap + pad * 2, H = Math.max(a.height, b.height) + pad * 2;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  // the passport cover showing around the open pages
  ctx.fillStyle = "#2E0E15";
  ctx.beginPath();
  ctx.roundRect(0, 0, W, H, 48);
  ctx.fill();
  ctx.strokeStyle = "rgba(242,182,90,0.45)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(14, 14, W - 28, H - 28, 38);
  ctx.stroke();
  // pages, each lifting slightly off the cover
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = 30;
  ctx.drawImage(a, pad, pad);
  ctx.drawImage(b, pad + a.width + gap, pad);
  ctx.restore();
  // spine: dark in the fold, a soft highlight either side
  const sx = pad + a.width;
  const g = ctx.createLinearGradient(sx - 70, 0, sx + 70, 0);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(0.42, "rgba(0,0,0,0.28)");
  g.addColorStop(0.5, "rgba(0,0,0,0.55)");
  g.addColorStop(0.58, "rgba(0,0,0,0.28)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(sx - 70, pad, 140, H - pad * 2);
  ctx.strokeStyle = "rgba(242,182,90,0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(sx, pad);
  ctx.lineTo(sx, H - pad);
  ctx.stroke();
  return new Promise((resolve) => canvas.toBlob((bl) => resolve(bl!), "image/png"));
}
