import type { CSSProperties, ReactNode } from "react";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LOGO_ARROW_BOTTOM, LOGO_ARROW_TOP, LOGO_VIEWBOX } from "@/lib/logo";

export const OG_SIZE = { width: 1200, height: 630 };

/* The brand blue, and the shades of it that give the picture depth. */
const OG = {
  blue: "#0c49f2",
  arrows: "#2f66fb",
  navy: "#071c66",
  soft: "#dde7ff",
  line: "#c9d8ff",
};

const SHADOW = "0 26px 50px rgba(4, 18, 84, 0.38)";

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

type OgFont = { name: string; data: Buffer; weight: 500 | 700; style: "normal" };
let fontsPromise: Promise<OgFont[]> | null = null;

/** Onest covers Ў Қ Ғ Ҳ ʻ, so nothing falls back. */
function loadOgFonts() {
  fontsPromise ??= Promise.all([font("Onest-Medium.ttf"), font("Onest-Bold.ttf")]).then(([medium, bold]) => [
    { name: "Onest", data: medium, weight: 500, style: "normal" },
    { name: "Onest", data: bold, weight: 700, style: "normal" },
  ]);
  return fontsPromise;
}

let logoPromise: Promise<string> | null = null;

/** Width to height of assets/logo-white.png. */
const LOGO_RATIO = 1074 / 256;

/** The white logo with the name, as a data URL (satori cannot read files by path). */
function loadOgLogo() {
  logoPromise ??= readFile(join(process.cwd(), "assets/logo-white.png")).then(
    (buf) => `data:image/png;base64,${buf.toString("base64")}`
  );
  return logoPromise;
}

const LOGO_HEIGHT = 104;

/** White, navy and pale cards take turns, so overlapping ones stay apart. */
const CARD_COLOURS = [
  { background: OG.navy, color: "#fff" },
  { background: "#fff", color: OG.blue },
  { background: OG.soft, color: OG.navy },
];

const centred: CSSProperties = { display: "flex", alignItems: "center", justifyContent: "center" };

/** The same word on three cards, one for each alphabet. */
export function WordCards({ words }: { words: string[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", transform: "rotate(-7deg)" }}>
      {words.map((word, i) => (
        <div
          key={word}
          style={{
            ...centred,
            ...CARD_COLOURS[i % CARD_COLOURS.length],
            width: 470,
            height: 160,
            marginTop: i ? -8 : 0,
            marginLeft: i * 18,
            borderRadius: 32,
            boxShadow: SHADOW,
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: -2,
          }}
        >
          {word}
        </div>
      ))}
    </div>
  );
}

/** One, two or four letters as keyboard keys. */
export function LetterKeys({ letters }: { letters: string[] }) {
  const size = [0, 330, 228, 0, 200][letters.length] ?? 200;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", width: size * 2 + 60, transform: "rotate(-7deg)" }}>
      {letters.map((letter, i) => (
        <div
          key={letter}
          style={{
            ...centred,
            // Two keys stand on a diagonal; four make a square with white and navy crossing.
            ...CARD_COLOURS[letters.length === 1 || (letters.length === 4 ? i === 0 || i === 3 : i === 1) ? 1 : 0],
            width: size,
            height: size,
            margin: letters.length === 2 ? (i ? "110px 0 0 -14px" : "0 0 110px 0") : 9,
            borderRadius: size * 0.2,
            boxShadow: SHADOW,
            fontSize: size * 0.6,
            fontWeight: 700,
          }}
        >
          {letter}
        </div>
      ))}
    </div>
  );
}

/** Two sheets of paper: the one before the conversion behind, the finished one in front. */
export function Sheets({ name }: { name: string }) {
  const sheet = (background: string, line: string, style: CSSProperties, heading?: string) => (
    <div
      style={{
        position: "absolute",
        width: 320,
        height: 410,
        display: "flex",
        flexDirection: "column",
        padding: 38,
        borderRadius: 28,
        background,
        boxShadow: SHADOW,
        ...style,
      }}
    >
      <div style={{ display: "flex", height: 140, fontSize: 112, fontWeight: 700, lineHeight: 1, letterSpacing: -3, color: OG.blue }}>
        {heading}
      </div>
      {[244, 210, 244, 150].map((width, i) => (
        <div key={i} style={{ width, height: 18, marginTop: 28, borderRadius: 9, background: line }} />
      ))}
    </div>
  );
  return (
    <div style={{ position: "relative", display: "flex", width: 450, height: 480 }}>
      {sheet(OG.navy, "#2b479f", { left: 0, top: 10, transform: "rotate(-13deg)" })}
      {sheet("#fff", OG.line, { left: 100, top: 40, transform: "rotate(5deg)" }, name)}
    </div>
  );
}

export interface OgCard {
  title: string;
  titleSize: number;
  /** One or two short lines under the title. */
  note: string[];
  /** Width of the right side, where the art stands. */
  artWidth: number;
  art: ReactNode;
}

/** The picture shown when a link is shared: the subject on the left, and the art inside the logo's two arrows. */
export async function renderOgCard({ title, titleSize, note, artWidth, art }: OgCard) {
  const [fonts, logo] = await Promise.all([loadOgFonts(), loadOgLogo()]);
  const ring = 700;

  return new ImageResponse(
    (
      <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", background: OG.blue, fontFamily: "Onest" }}>
        <svg
          viewBox={LOGO_VIEWBOX}
          width={ring}
          height={ring}
          style={{ position: "absolute", left: OG_SIZE.width - artWidth / 2 - ring / 2, top: (OG_SIZE.height - ring) / 2 }}
        >
          <path d={LOGO_ARROW_TOP} fill={OG.arrows} />
          <path d={LOGO_ARROW_BOTTOM} fill={OG.arrows} />
        </svg>
        <div
          style={{
            width: OG_SIZE.width - artWidth,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 20px 56px 60px",
            color: "#fff",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={logo} height={LOGO_HEIGHT} width={Math.round(LOGO_HEIGHT * LOGO_RATIO)} />
          <div style={{ fontSize: titleSize, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1.5, textWrap: "balance" }}>
            {/* "Ö, Ğ, Ş, Ç" stays on one line. */}
            {title.replace(/(?<=(?<!\p{L})\p{L},) (?=\p{L}(?!\p{L}))/gu, "\u00a0")}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 34, fontWeight: 500, lineHeight: 1.35, color: OG.soft }}>
            {note.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        </div>
        <div style={{ ...centred, width: artWidth, height: "100%" }}>{art}</div>
      </div>
    ),
    { ...OG_SIZE, fonts }
  );
}
