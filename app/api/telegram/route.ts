import { after } from "next/server";
import { type TelegramUpdate, createTelegramApi, handleUpdate, isFromTelegram } from "@/lib/telegramBot";

/** Big files need time to convert. */
export const maxDuration = 300;

/** Telegram sends every message for @kirillotinuz_bot here. */
export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token) return new Response("Bot is not set up", { status: 503 });
  if (!isFromTelegram(token, request.headers.get("x-telegram-bot-api-secret-token"))) return new Response("Unauthorized", { status: 401 });

  const update = (await request.json().catch(() => null)) as TelegramUpdate | null;
  // Answered at once, or Telegram would send a slow file again.
  if (update) after(() => handleUpdate(update, createTelegramApi(token)));
  return new Response("ok");
}
