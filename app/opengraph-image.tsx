import { ImageResponse } from "next/og";
import { OG, OG_SIZE, OgBrand, loadOgFonts, loadOgLogo } from "@/lib/og";

export const alt = "KirilLotin.uz: kirilldan lotinga va lotindan kirillga";
export const size = OG_SIZE;
export const contentType = "image/png";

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
          background: OG.blue,
          color: "#fff",
          fontFamily: "Onest",
        }}
      >
        <OgBrand logo={logo} height={150} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 70, lineHeight: 1.12, letterSpacing: -2, maxWidth: 760 }}>
            Kirilldan lotinga va lotindan kirillga
          </div>
          <div style={{ marginTop: 24, fontSize: 36, color: OG.soft }}>Yangi lotin ham bor. Matn va Word fayllar uchun. Bepul.</div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
