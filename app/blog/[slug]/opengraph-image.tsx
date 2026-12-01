import { ImageResponse } from "next/og";
import { getPost } from "@/lib/posts";
import { convertText } from "@/lib/converter";

export const alt = "Kirillotin.uz Blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function BlogPostOG({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post
    ? convertText(post.title, "cyrillic", "latin-old")
    : "Kiril Lotin Konvertor Blog";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #0f172a 0%, #0369a1 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 700, color: "#7dd3fc" }}>
          Kirillotin.uz • O&apos;zbek tili va imlo qo&apos;llanmasi
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: -1,
            maxWidth: 1040,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 24, opacity: 0.85 }}>
          kirillotin.uz/blog
        </div>
      </div>
    ),
    size
  );
}
