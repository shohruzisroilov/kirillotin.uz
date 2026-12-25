import { ImageResponse } from "next/og";
import { getPost } from "@/lib/posts";
import { convertText } from "@/lib/converter";
import { formatPostDate } from "@/lib/formatDate";
import { OG, OG_SIZE, OgBrand, loadOgFonts, loadOgLogo } from "@/lib/og";

export const alt = "Kirillotin.uz maqolalari";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function BlogPostOG({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post ? convertText(post.title, "cyrillic", "latin-old") : "Kiril Lotin Konvertor blogi";
  const fontSize = title.length > 70 ? 54 : title.length > 45 ? 64 : 76;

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
        <OgBrand logo={logo} />
        <div style={{ display: "flex", fontSize, lineHeight: 1.12, letterSpacing: -1.5, maxWidth: 1040 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: OG.soft }}>
          <span>{post ? formatPostDate(post.date, "uz-lat") : "kirillotin.uz/blog"}</span>
          <span>Shohruz Isroilov</span>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
