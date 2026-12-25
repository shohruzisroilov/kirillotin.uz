import { TELEGRAM_BOT } from "@/lib/site";
import { createTelegramApi, setUpBot } from "@/lib/telegramBot";

export const dynamic = "force-dynamic";

const page = (text: string, status = 200) =>
  new Response(text, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });

/**
 * Opened once in a browser after the token is added or changed. It takes nothing
 * from the visitor and always writes the same values, so anyone may open it.
 */
export async function GET() {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token) return page("TELEGRAM_BOT_TOKEN topilmadi. Uni Vercel sozlamalariga qoʻshing va saytni qayta deploy qiling.", 503);
  try {
    await setUpBot(token, createTelegramApi(token));
    return page(`Tayyor. Bot ishlayapti: ${TELEGRAM_BOT}`);
  } catch (error) {
    console.error("Telegram setup:", error instanceof Error ? error.message : "unknown error");
    return page("Bot ulanmadi. Tokenni tekshiring va qayta urinib koʻring.", 502);
  }
}
