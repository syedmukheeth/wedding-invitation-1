import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { getWedding } from "@/content/get-wedding";
import { formatDate } from "@/engine/lib/dates";
import { sanitizeGuest } from "@/engine/lib/guest";

/*
 * Link preview image for WhatsApp, Instagram DMs and iMessage: the palace door the guest
 * is about to open, the guest's own name, the names and the date. Rendered as PNG by
 * next/og, then re-encoded to JPEG so it stays well under WhatsApp's ~300 KB preview limit.
 */

const LATIN =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 &,.'’:;!?()-#/·°";

async function googleFont(family: string, spec: string, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:${spec}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!src) throw new Error(`Font not available: ${family}`);
  return (await fetch(src[1])).arrayBuffer();
}

let fontsPromise: Promise<{ name: string; data: ArrayBuffer; weight: 400 | 600; style: "normal" | "italic" }[]> | null = null;
function loadFonts() {
  fontsPromise ??= Promise.all([
    googleFont("Cormorant Garamond", "ital,wght@1,600", LATIN),
    googleFont("Cormorant Garamond", "wght@400", LATIN),
  ]).then(([italic, regular]) => [
    { name: "Cormorant", data: italic, weight: 600, style: "italic" },
    { name: "Cormorant", data: regular, weight: 400, style: "normal" },
  ]);
  fontsPromise.catch(() => {
    fontsPromise = null;
  });
  return fontsPromise;
}

// The photo never changes per request: read it once, from the project root so it is traced into the function.
const photo = `data:image/jpeg;base64,${await readFile(join(process.cwd(), "public/photos/og-side.jpg"), "base64")}`;

// next/og cannot shape Devanagari conjuncts, so the invocation is pre-rendered at 2x by the
// workspace script og-invocation.mjs (wedding-invite-engine skill) and shown at half size.
const invocationPng = await readFile(join(process.cwd(), "public/photos/og-invocation.png"));
const invocation = {
  src: `data:image/png;base64,${invocationPng.toString("base64")}`,
  width: invocationPng.readUInt32BE(16) / 2,
  height: invocationPng.readUInt32BE(20) / 2,
};

export async function GET(req: Request) {
  const url = new URL(req.url);
  const guest = sanitizeGuest(url.searchParams.get("to"));
  const [w, fonts] = await Promise.all([getWedding(), loadFonts()]);
  const names = `${w.couple.a.short.en} & ${w.couple.b.short.en}`;

  const png = new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#170a0d" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} width={520} height={630} alt="" style={{ objectFit: "cover" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            flex: 1,
            padding: "0 48px",
            border: "2px solid #cda453",
            margin: 24,
            textAlign: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={invocation.src} width={invocation.width} height={invocation.height} alt="" />
          <div style={{ fontFamily: "Cormorant", fontStyle: "italic", fontWeight: 600, fontSize: 40, color: "#e7cb8e", marginTop: 30 }}>
            {guest ? `Dear ${guest},` : "You are invited"}
          </div>
          <div style={{ fontFamily: "Cormorant", fontSize: 28, color: "#d8c7aa", marginTop: 8 }}>
            {guest ? "you are invited to the wedding of" : "to the wedding of"}
          </div>
          <div style={{ fontFamily: "Cormorant", fontStyle: "italic", fontWeight: 600, fontSize: 78, color: "#cda453", marginTop: 14, lineHeight: 1.1 }}>
            {names}
          </div>
          <div style={{ fontFamily: "Cormorant", fontSize: 30, color: "#f3e9d8", marginTop: 22 }}>
            {formatDate(w.weddingDate, "en", { weekday: true })}
          </div>
          <div style={{ fontFamily: "Cormorant", fontSize: 26, color: "#ae987c", marginTop: 4 }}>{w.city.en}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts },
  );

  const jpeg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
