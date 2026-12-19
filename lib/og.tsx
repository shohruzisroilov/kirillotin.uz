import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

/* Same palette as tailwind.config.ts ("The Quiet Reference"). */
export const OG = {
  paper: "#f6f5f1",
  paperDeep: "#efede7",
  rule: "#d2cfc5",
  ink: "#1c1b19",
  muted: "#6f6c63",
  lapis: "#2553b0",
};

let fontsPromise: Promise<{ name: string; data: Buffer; weight: 500 | 600; style: "normal" | "italic" }[]> | null = null;

/** Source Serif 4 + Onest: both cover Ў Қ Ғ Ҳ ʻ, so nothing falls back. */
export function loadOgFonts() {
  fontsPromise ??= (async () => {
    const dir = join(process.cwd(), "assets/fonts");
    const [serif, serifItalic, sans] = await Promise.all([
      readFile(join(dir, "SourceSerif4-SemiBold.ttf")),
      readFile(join(dir, "SourceSerif4-MediumItalic.ttf")),
      readFile(join(dir, "Onest-Medium.ttf")),
    ]);
    return [
      { name: "Source Serif", data: serif, weight: 600 as const, style: "normal" as const },
      { name: "Source Serif", data: serifItalic, weight: 500 as const, style: "italic" as const },
      { name: "Onest", data: sans, weight: 500 as const, style: "normal" as const },
    ];
  })();
  return fontsPromise;
}

let logoPromise: Promise<string> | null = null;

/** The site logo as a data URL (satori cannot read files by path). */
export function loadOgLogo() {
  logoPromise ??= readFile(join(process.cwd(), "public/logo-kl.png")).then(
    (buf) => `data:image/png;base64,${buf.toString("base64")}`
  );
  return logoPromise;
}

/** Wordmark used in the corner of every card. */
export function OgBrand({ logo }: { logo: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={logo} width={48} height={48} />
      <div style={{ display: "flex", fontFamily: "Source Serif", fontSize: 32, fontWeight: 600, color: OG.ink }}>
        kirillotin<span style={{ color: OG.muted }}>.uz</span>
      </div>
    </div>
  );
}
