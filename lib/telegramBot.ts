import { createHash, timingSafeEqual } from "node:crypto";
import { type Script, convertText, counterpartScript, detectScript } from "./converter.ts";
import { EXPLAINED_FILES, convertFile, fileKind, isValidFileSize, readFileText } from "./files.ts";
import { SITE_URL } from "./site.ts";
import { translations } from "./translations.ts";

/*
 * @kirillotinuz_bot: a text or a file comes in, the same thing in the other
 * alphabet goes back. Nothing is stored: when another alphabet is asked for with
 * the button, the original is read from the message the bot has replied to.
 */

/* ------------------------------ Telegram API ------------------------------ */

interface TelegramFile {
  file_id: string;
  file_name?: string;
  file_size?: number;
}

export interface TelegramMessage {
  message_id: number;
  chat: { id: number; type: string };
  text?: string;
  caption?: string;
  document?: TelegramFile;
  reply_to_message?: TelegramMessage;
  photo?: unknown;
  video?: unknown;
  audio?: unknown;
  voice?: unknown;
  video_note?: unknown;
  sticker?: unknown;
}

export interface TelegramUpdate {
  message?: TelegramMessage;
  callback_query?: { id: string; data?: string; message?: TelegramMessage };
}

export interface TelegramApi {
  call<T = unknown>(method: string, body: Record<string, unknown> | FormData): Promise<T>;
  download(path: string): Promise<Blob>;
}

/** Errors name the method only: an address here holds the token, so it must never reach a log. */
export function createTelegramApi(token: string, fetcher: typeof fetch = fetch): TelegramApi {
  const host = "https://api.telegram.org";
  return {
    async call<T>(method: string, body: Record<string, unknown> | FormData) {
      const form = body instanceof FormData;
      const response = await fetcher(`${host}/bot${token}/${method}`, {
        method: "POST",
        headers: form ? undefined : { "Content-Type": "application/json" },
        body: form ? body : JSON.stringify(body),
      });
      const answer = (await response.json().catch(() => ({}))) as { ok?: boolean; result?: T; description?: string };
      if (!answer.ok) throw new Error(`${method}: ${response.status} ${answer.description ?? ""}`.trim());
      return answer.result as T;
    },
    async download(path) {
      const response = await fetcher(`${host}/file/bot${token}/${path}`);
      if (!response.ok) throw new Error(`download: ${response.status}`);
      return response.blob();
    },
  };
}

/** Telegram sends this back with every update. Made from the token, so there is one secret to keep, not two. */
export const webhookSecret = (token: string) => createHash("sha256").update(`webhook:${token}`).digest("hex");

export function isFromTelegram(token: string, header: string | null): boolean {
  const expected = Buffer.from(webhookSecret(token));
  const given = Buffer.from(header ?? "");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/* ---------------------------------- Texts --------------------------------- */

const t = translations["uz-lat"];

const LABEL: Record<Script, string> = {
  cyrillic: t.scriptCyrillic,
  "latin-old": t.scriptLatinOld,
  "latin-new": t.scriptLatinNew,
};

const START = [
  "Assalomu alaykum! Matn yoki fayl yuboring, bot uni kirilldan lotinga yoki lotindan kirillga oʻgirib beradi.",
  `Yangi lotin alifbosi (Ö, Ğ, Ş, Ç) kerak boʻlsa, javob ostidagi «${LABEL["latin-new"]}da» tugmasini bosing.`,
  "Fayllar: Word, Excel, PowerPoint va TXT, 10 MB gacha. Bot matn va fayllaringizni saqlamaydi.",
  "Ассалому алайкум! Матн ёки файл юборинг, бот уни кириллдан лотинга ёки лотиндан кириллга ўгириб беради. Янги лотин алифбоси ҳам бор.",
].join("\n\n");

const SEND_SOMETHING = "Oʻgirish uchun matn yoki Word, Excel, PowerPoint, TXT fayl yuboring.";
const FILE_READY = "Fayl tayyor.";
const TOO_BIG_INSIDE = "Bu fayl bot uchun juda katta. Uni saytda oʻgirishingiz mumkin.";
const ORIGINAL_GONE = "Asl matn yoki fayl topilmadi. Uni qayta yuboring.";
const DONATE = "Bot foydali boʻlgan boʻlsa, 5\u00a0000 soʻm bilan qoʻllab-quvvatlashingiz mumkin.";

/* --------------------------------- Replies -------------------------------- */

/** Visits from the bot are counted apart from the rest. */
const siteLink = (path: string) => `${SITE_URL}${path}?utm_source=telegram&utm_medium=bot`;
const SITE_ROW = [{ text: "Saytda ochish", url: siteLink("/") }];
const DONATE_ROW = [{ text: t.navDonate, url: siteLink("/minnatdorchilik") }];

const SCRIPTS = Object.keys(LABEL) as Script[];

/** The one alphabet that is neither the original's nor the reply's. */
function otherScriptRow(from: Script, to: Script) {
  const other = SCRIPTS.find((script) => script !== from && script !== to)!;
  return [{ text: `${LABEL[other]}da`, callback_data: `to:${other}` }];
}

const replyTo = (message: TelegramMessage) => ({
  chat_id: message.chat.id,
  reply_parameters: { message_id: message.message_id, allow_sending_without_reply: true },
});

/** Telegram's limit for a button that copies a text. */
const MAX_COPY = 256;

/**
 * A converted text must be copied with one tap: a short one with a button, and one
 * that is too long for the button as a block that Telegram itself lets people copy.
 */
const copyRow = (text: string) => (text.length <= MAX_COPY ? [[{ text: t.panelOutputCopy, copy_text: { text } }]] : []);
const copyBlock = (part: string, whole: string) => (whole.length > MAX_COPY ? { entities: [{ type: "pre", offset: 0, length: part.length }] } : {});

const say = (api: TelegramApi, message: TelegramMessage, text: string, rows: unknown[] = [], extra: Record<string, unknown> = {}) =>
  api.call("sendMessage", {
    ...replyTo(message),
    text,
    ...extra,
    link_preview_options: { is_disabled: true },
    ...(rows.length ? { reply_markup: { inline_keyboard: rows } } : {}),
  });

const MAX_MESSAGE = 4096;

/** Cuts a text that is longer than one message, at a line end or a space when there is one. */
export function splitMessage(text: string, limit = MAX_MESSAGE): string[] {
  const parts: string[] = [];
  let rest = text;
  while (rest.length > limit) {
    const window = rest.slice(0, limit);
    let cut = Math.max(window.lastIndexOf("\n"), window.lastIndexOf(" ")) + 1;
    if (cut < limit / 2) cut = /[\uD800-\uDBFF]$/.test(window) ? limit - 1 : limit;
    parts.push(rest.slice(0, cut));
    rest = rest.slice(cut);
  }
  parts.push(rest);
  return parts.filter((part) => part.trim());
}

const textOf = (message: TelegramMessage) => message.text ?? message.caption ?? "";
const hasLetters = (text: string) => /\p{L}/u.test(text);

async function sendText(api: TelegramApi, original: TelegramMessage, wanted?: Script, shown?: TelegramMessage) {
  const text = textOf(original);
  const from = detectScript(text);
  const to = wanted && wanted !== from ? wanted : counterpartScript(from);
  const converted = convertText(text, from, to);
  const rows = [...copyRow(converted), otherScriptRow(from, to), SITE_ROW];
  const parts = splitMessage(converted);

  // The reply changes in place, unless the text took several messages in either alphabet.
  const oneMessage = SCRIPTS.every((script) => convertText(text, from, script).length <= MAX_MESSAGE);
  if (shown && oneMessage) {
    await api.call("editMessageText", {
      chat_id: shown.chat.id,
      message_id: shown.message_id,
      text: parts[0],
      ...copyBlock(parts[0], converted),
      link_preview_options: { is_disabled: true },
      reply_markup: { inline_keyboard: rows },
    });
    return;
  }
  for (const [i, part] of parts.entries()) {
    await say(api, original, part, i === parts.length - 1 ? rows : [], copyBlock(part, converted));
  }
}

/** A small archive can hold a huge document. The server has less room for it than the visitor's own device. */
const MAX_UNPACKED_BYTES = 60 * 1024 * 1024;

async function unpackedSize(file: Blob): Promise<number> {
  const { default: JSZip } = await import("jszip");
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  let total = 0;
  for (const part of Object.values(zip.files)) {
    if (/\.(xml|rels)$/i.test(part.name)) total += (part as unknown as { _data?: { uncompressedSize?: number } })._data?.uncompressedSize ?? 0;
  }
  return total;
}

/** About one file in five: without a memory of who was asked, that is what "now and then" can mean. */
const asksForSupport = (message: TelegramMessage) => message.message_id % 5 === 0;

async function sendFile(api: TelegramApi, original: TelegramMessage, wanted?: Script) {
  const { file_id, file_name = "", file_size = 0 } = original.document!;
  const kind = fileKind({ name: file_name });
  if (!kind) {
    const ending = file_name.toLowerCase().match(/\.[^.]+$/)?.[0] ?? "";
    if (ending === ".pdf") return say(api, original, t.uploaderErrPdf);
    return say(api, original, EXPLAINED_FILES.includes(ending) ? t.uploaderErrOld : t.uploaderErrFormat);
  }
  if (!isValidFileSize({ size: file_size })) return say(api, original, t.uploaderErrSize);

  // Only shows "sending a file..." in the chat: not worth stopping for.
  await api.call("sendChatAction", { chat_id: original.chat.id, action: "upload_document" }).catch(() => {});
  const { file_path } = await api.call<{ file_path: string }>("getFile", { file_id });
  const file = await api.download(file_path);

  let text: string;
  try {
    if (kind !== "txt" && (await unpackedSize(file)) > MAX_UNPACKED_BYTES) return say(api, original, TOO_BIG_INSIDE, [SITE_ROW]);
    text = await readFileText(file, kind);
  } catch {
    return say(api, original, t.uploaderErrRead);
  }
  if (!text.trim()) return say(api, original, t.uploaderErrEmpty);

  const from = detectScript(text);
  const to = wanted && wanted !== from ? wanted : counterpartScript(from);
  const converted = await convertFile(file, kind, (part) => convertText(part, from, to));

  const asks = asksForSupport(original);
  const form = new FormData();
  form.set("chat_id", String(original.chat.id));
  form.set("reply_parameters", JSON.stringify(replyTo(original).reply_parameters));
  form.set("caption", asks ? `${FILE_READY}\n\n${DONATE}` : FILE_READY);
  form.set("reply_markup", JSON.stringify({ inline_keyboard: [otherScriptRow(from, to), asks ? DONATE_ROW : SITE_ROW] }));
  form.set("document", converted, `${file_name.replace(/\.[^/.]+$/, "")}_converted.${kind}`);
  await api.call("sendDocument", form);
}

/* --------------------------------- Updates -------------------------------- */

const isScript = (value: string | undefined): value is Script => SCRIPTS.includes(value as Script);

async function answerButton(api: TelegramApi, query: NonNullable<TelegramUpdate["callback_query"]>) {
  const shown = query.message;
  const original = shown?.reply_to_message;
  const wanted = query.data?.replace(/^to:/, "");
  const found = !!original && (!!original.document || hasLetters(textOf(original)));
  await api
    .call("answerCallbackQuery", { callback_query_id: query.id, ...(found ? {} : { text: ORIGINAL_GONE, show_alert: true }) })
    .catch(() => {}); // An old button: the reply below still works.
  if (!found || !isScript(wanted)) return;
  // A reply quoted by Telegram may come without its chat's type, so the shown message's chat is used.
  const source = { ...original, chat: shown.chat };
  if (source.document) await sendFile(api, source, wanted);
  else await sendText(api, source, wanted, shown);
}

async function answerMessage(api: TelegramApi, message: TelegramMessage) {
  if (message.document) return sendFile(api, message);
  const text = textOf(message);
  if (/^\/(start|help)\b/.test(text)) return say(api, message, START, [SITE_ROW]);
  if (hasLetters(text) && !/^\/\w+$/.test(text)) return sendText(api, message);
  const { photo, video, audio, voice, video_note, sticker } = message;
  if (text || photo || video || audio || voice || video_note || sticker) return say(api, message, SEND_SOMETHING);
}

/** Never throws: an error answered to Telegram would only bring the same update back. */
export async function handleUpdate(update: TelegramUpdate, api: TelegramApi): Promise<void> {
  const message = update.message ?? update.callback_query?.message;
  // Groups come later: there the bot would answer people who did not ask it.
  if (message?.chat.type !== "private") return;
  try {
    if (update.callback_query) await answerButton(api, update.callback_query);
    else await answerMessage(api, message);
  } catch (error) {
    const reason = error instanceof Error ? error.message : "unknown error";
    if (reason.includes("message is not modified")) return; // The same button pressed twice.
    console.error("Telegram bot:", reason);
    if (/^\w+: 403/.test(reason)) return; // The person has blocked the bot.
    await say(api, message, message.document ? t.uploaderErrRead : "Xatolik yuz berdi. Birozdan keyin qayta yuboring.").catch(() => {});
  }
}

/* ---------------------------------- Setup --------------------------------- */

/** Tells Telegram where the bot lives and what to show about it. Safe to repeat. */
export async function setUpBot(token: string, api: TelegramApi): Promise<void> {
  await api.call("setWebhook", {
    url: `${SITE_URL}/api/telegram`,
    secret_token: webhookSecret(token),
    allowed_updates: ["message", "callback_query"],
  });
  await api.call("setMyCommands", { commands: [{ command: "start", description: "Botdan qanday foydalaniladi" }] });
  await api.call("setMyDescription", {
    description:
      "Matn yoki fayl yuboring, bot uni kirilldan lotinga yoki lotindan kirillga oʻgirib beradi. Yangi lotin alifbosi (Ö, Ğ, Ş, Ç) ham bor. Word, Excel, PowerPoint va TXT fayllar ham boʻladi. Bepul.",
  });
  await api.call("setMyShortDescription", { short_description: "Matn va fayllarni kirill, lotin va yangi lotin alifbosida oʻgirib beradi. kirillotin.uz" });
}
