import { NextResponse, type NextRequest } from "next/server";
import { getPost, posts } from "@/lib/posts";
import { convertText } from "@/lib/converter";
import { SITE_URL } from "@/lib/site";

const AGENT_LINK_HEADER = [
  `</llms.txt>; rel="alternate"; type="text/plain"`,
  `</.well-known/agent-card.json>; rel="agent-card"; type="application/json"`,
  `</.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"`,
  `</.well-known/agent-skills/index.json>; rel="agent-skills"; type="application/json"`,
  `</sitemap.xml>; rel="sitemap"; type="application/xml"`,
].join(", ");

const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes";

function buildHomeMarkdown(lang: "uz" | "en" | "ru"): string {
  if (lang === "en") {
    return [
      "# Uzbek Cyrillic to Latin Converter Online — Kirillotin.uz",
      "",
      `Canonical URL: ${SITE_URL}/en`,
      "",
      "Free, instant, 100% browser-based Uzbek transliteration tool supporting Cyrillic, Traditional Latin (1995), and New Latin (2026 law, in force from 22 April 2027) across all 6 conversion directions.",
      "",
      "## Key Capabilities",
      "- Bidirectional text conversion: Cyrillic ↔ Traditional Latin (Oʻ, Gʻ, Sh, Ch) ↔ New Latin (Ö, Ğ, Ş, Ç)",
      "- Client-side Word (`.docx`), Excel (`.xlsx`), PowerPoint (`.pptx`) and `.txt` file conversion preserving formatting, tables and formulas",
      "- Automatic script detection and offline PWA support",
      "- 100% private: text and documents never leave the user's browser",
      "",
      "## Guides",
      ...posts.slice(0, 6).map(
        (p) => `- [${convertText(p.title, "cyrillic", "latin-old")}](${SITE_URL}/blog/${p.slug})`
      ),
      "",
    ].join("\n");
  }

  if (lang === "ru") {
    return [
      "# Конвертер узбекской кириллицы в латиницу — Kirillotin.uz",
      "",
      `Canonical URL: ${SITE_URL}/ru`,
      "",
      "Бесплатный сайт переводит узбекский текст между кириллицей, нынешней латиницей (1995) и новой латиницей (закон 2026 года, вступает в силу 22 апреля 2027 года).",
      "",
      "## Возможности",
      "- Мгновенное преобразование во всех 6 направлениях и автоопределение алфавита",
      "- Конвертация `.docx`, `.xlsx`, `.pptx` и `.txt` с сохранением таблиц, формул и стилей",
      "- Текст и файлы никуда не отправляются: всё переводится на устройстве пользователя",
      "",
    ].join("\n");
  }

  return [
    "# Kiril Lotin Konvertor — Lotin Kiril Onlayn | Kirillotin.uz",
    "",
    `Canonical URL: ${SITE_URL}`,
    "",
    "Oʻzbekcha matn, Word, Excel, PowerPoint va `.txt` fayllarni kirill, hozirgi lotin (1995) va yangi lotin (2027-yil 22-apreldan) yozuvlariga bepul oʻgiradigan sayt.",
    "",
    "## Asosiy imkoniyatlar",
    "- Kirilldan lotinga va lotindan kirillga, jami 6 yoʻnalish; matn yozilishi bilan oʻgiriladi",
    "- `.docx`, `.xlsx`, `.pptx` va `.txt` fayllarni shrift, jadval va formulalarni buzmay oʻgirish",
    "- Kirill yoki lotinligini sayt oʻzi aniqlaydi, internetsiz ham ishlaydi",
    "- Matn va hujjatlar hech qayerga yuborilmaydi",
    "",
    "## Maqolalar",
    ...posts.map(
      (p) => `- [${convertText(p.title, "cyrillic", "latin-old")}](${SITE_URL}/blog/${p.slug})`
    ),
    "",
  ].join("\n");
}

function buildBlogMarkdown(slug?: string): string | null {
  if (!slug) {
    return [
      "# Kirillotin.uz maqolalari: kirill va lotinda toʻgʻri yozish",
      "",
      `Canonical URL: ${SITE_URL}/blog`,
      "",
      ...posts.map((p) => {
        const title = convertText(p.title, "cyrillic", "latin-old");
        const desc = convertText(p.description, "cyrillic", "latin-old");
        return `- [${title}](${SITE_URL}/blog/${p.slug}) (${p.date}) — ${desc}`;
      }),
      "",
    ].join("\n");
  }

  const post = getPost(slug);
  if (!post) return null;

  const title = convertText(post.title, "cyrillic", "latin-old");
  const desc = convertText(post.description, "cyrillic", "latin-old");

  return [
    `# ${title}`,
    "",
    `Cyrillic Title: ${post.title}`,
    `Canonical URL: ${SITE_URL}/blog/${post.slug}`,
    `Published: ${post.date} | Reading time: ${post.readingMinutes} min`,
    "",
    desc,
    "",
    `Keywords: ${post.keywords.join(", ")}`,
    "",
    `Full article available at ${SITE_URL}/blog/${post.slug}`,
    "",
  ].join("\n");
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/.well-known") ||
    /\.(png|jpg|jpeg|webp|avif|svg|ico|css|js|json|txt|xml|webmanifest)$/i.test(pathname)
  ) {
    return NextResponse.next();
  }

  const accept = request.headers.get("accept") || "";
  if (accept.includes("text/markdown")) {
    let md: string | null = null;
    if (pathname === "/") md = buildHomeMarkdown("uz");
    else if (pathname === "/en") md = buildHomeMarkdown("en");
    else if (pathname === "/ru") md = buildHomeMarkdown("ru");
    else if (pathname === "/blog") md = buildBlogMarkdown();
    else if (pathname.startsWith("/blog/")) {
      const slug = pathname.slice("/blog/".length).replace(/\/+$/, "");
      md = buildBlogMarkdown(slug);
    }

    if (md) {
      const approxTokens = String(Math.max(1, Math.ceil(md.length / 4)));
      return new NextResponse(md, {
        status: 200,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Vary": "Accept",
          "Content-Signal": CONTENT_SIGNAL,
          "Link": AGENT_LINK_HEADER,
          "x-markdown-tokens": approxTokens,
        },
      });
    }
  }

  const response = NextResponse.next();
  response.headers.set("Link", AGENT_LINK_HEADER);
  response.headers.set("Content-Signal", CONTENT_SIGNAL);
  response.headers.set("Vary", "Accept");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
