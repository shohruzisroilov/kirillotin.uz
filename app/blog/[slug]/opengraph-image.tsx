import { ImageResponse } from "next/og";
import { getPost } from "@/lib/posts";
import { convertText } from "@/lib/converter";
import { formatPostDate } from "@/lib/formatDate";
import { OG, OG_SIZE, OgBrand, loadOgFonts, loadOgLogo } from "@/lib/og";

export const alt = "Kirillotin.uz blog";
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
          background: OG.paper,
          color: OG.ink,
          fontFamily: "Onest",
          borderLeft: `16px solid ${OG.lapis}`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <OgBrand logo={logo} />
          <div style={{ fontSize: 22, color: OG.muted, letterSpacing: 2 }}>BLOG</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {post && (
            <div style={{ fontFamily: "Source Serif", fontStyle: "italic", fontWeight: 500, fontSize: 30, color: OG.muted, marginBottom: 22 }}>
              {post.title.length > 60 ? `${post.title.slice(0, 58)}…` : post.title}
            </div>
          )}
          <div style={{ fontFamily: "Source Serif", fontWeight: 600, fontSize, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1000 }}>
            {title}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: OG.muted, borderTop: `2px solid ${OG.rule}`, paddingTop: 22 }}>
          <span>{post ? `${formatPostDate(post.date, "uz-lat")} · ${post.readingMinutes} daqiqa oʻqish` : "kirillotin.uz/blog"}</span>
          <span>Shohruz Isroilov</span>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
