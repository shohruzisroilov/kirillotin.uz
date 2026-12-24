import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

/* The brand picture's two colours. */
export const OG = {
  blue: "#0c49f2",
  soft: "#dde7ff",
};

let fontsPromise: Promise<{ name: string; data: Buffer; weight: 500; style: "normal" }[]> | null = null;

/** Onest covers Ў Қ Ғ Ҳ ʻ, so nothing falls back. */
export function loadOgFonts() {
  fontsPromise ??= readFile(join(process.cwd(), "assets/fonts/Onest-Medium.ttf")).then((data) => [
    { name: "Onest", data, weight: 500 as const, style: "normal" as const },
  ]);
  return fontsPromise;
}

let logoPromise: Promise<string> | null = null;

/** Width to height of assets/logo-white.png. */
const LOGO_RATIO = 1074 / 256;

/** The white logo with the name, as a data URL (satori cannot read files by path). */
export function loadOgLogo() {
  logoPromise ??= readFile(join(process.cwd(), "assets/logo-white.png")).then(
    (buf) => `data:image/png;base64,${buf.toString("base64")}`
  );
  return logoPromise;
}

/** The logo in the corner of every card. */
export function OgBrand({ logo, height = 84 }: { logo: string; height?: number }) {
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img src={logo} height={height} width={Math.round(height * LOGO_RATIO)} />;
}
