import { ImageResponse } from "next/og";
import { OG, OG_SIZE, OgBrand, loadOgFonts, loadOgLogo } from "@/lib/og";

export const alt = "Kiril ↔ Lotin konvertor — kirillotin.uz";
export const size = OG_SIZE;
export const contentType = "image/png";

const PAIRS: [string, string][] = [
  ["Ўзбекистон", "Oʻzbekiston"],
  ["Ғалаба", "Gʻalaba"],
  ["Ҳаёт", "Hayot"],
];

export default async function OGImage() {
  const [fonts, logo] = await Promise.all([loadOgFonts(), loadOgLogo()]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: OG.paper,
          color: OG.ink,
          fontFamily: "Onest",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <OgBrand logo={logo} />
          <div style={{ fontSize: 22, color: OG.muted, letterSpacing: 2 }}>BEPUL · REKLAMASIZ</div>
        </div>

        <div style={{ display: "flex", gap: 56, alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ fontFamily: "Source Serif", fontWeight: 600, fontSize: 84, lineHeight: 1.02, letterSpacing: -2 }}>
              Kiril Lotin
            </div>
            <div style={{ fontFamily: "Source Serif", fontStyle: "italic", fontWeight: 500, fontSize: 84, lineHeight: 1.08, color: OG.muted, letterSpacing: -2 }}>
              konvertor
            </div>
            <div style={{ marginTop: 28, fontSize: 28, lineHeight: 1.4, color: OG.muted, maxWidth: 560 }}>
              Matn va .docx fayllarni brauzerning oʻzida bir zumda oʻgiring.
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", width: 430, borderTop: `2px solid ${OG.rule}` }}>
            {PAIRS.map(([cyr, lat]) => (
              <div
                key={cyr}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  padding: "18px 0",
                  borderBottom: `2px solid ${OG.rule}`,
                  fontFamily: "Source Serif",
                  fontSize: 36,
                }}
              >
                <span style={{ fontWeight: 600 }}>{cyr}</span>
                <span style={{ fontStyle: "italic", fontWeight: 500, color: OG.lapis }}>{lat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
