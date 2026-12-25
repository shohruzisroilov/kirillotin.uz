import assert from "node:assert/strict";
import { test } from "node:test";
import JSZip from "jszip";
import { readFileText } from "../lib/files.ts";
import {
  type TelegramMessage,
  createTelegramApi,
  handleUpdate,
  isFromTelegram,
  setUpBot,
  splitMessage,
  webhookSecret,
} from "../lib/telegramBot.ts";

const TOKEN = "123:TEST";

interface Call {
  method: string;
  body: any; // eslint-disable-line @typescript-eslint/no-explicit-any
}

/** Stands in for Telegram: keeps every call and hands out one file. */
function fakeTelegram(file?: Blob, answers: Record<string, unknown> = {}) {
  const calls: Call[] = [];
  const fetcher = (async (url: string, init?: RequestInit) => {
    if (url.includes("/file/bot")) return new Response(file);
    const method = url.split("/").pop()!;
    const body = init?.body instanceof FormData ? Object.fromEntries(init.body) : JSON.parse(String(init?.body));
    calls.push({ method, body });
    return Response.json(answers[method] ?? { ok: true, result: method === "getFile" ? { file_path: "documents/file_1" } : {} });
  }) as typeof fetch;
  return { calls, api: createTelegramApi(TOKEN, fetcher) };
}

const chat = { id: 7, type: "private" };
const message = (rest: Partial<TelegramMessage>): TelegramMessage => ({ message_id: 11, chat, ...rest });
const buttons = (call: Call) => {
  const markup = call.body.reply_markup;
  return (typeof markup === "string" ? JSON.parse(markup) : markup).inline_keyboard.flat();
};

async function wordFile(text: string): Promise<Blob> {
  const zip = new JSZip();
  zip.file("word/document.xml", `<w:document><w:body><w:p><w:r><w:t>${text}</w:t></w:r></w:p></w:body></w:document>`);
  return new Blob([await zip.generateAsync({ type: "arraybuffer", compression: "DEFLATE" })]);
}

test("a text comes back in the other alphabet, as an answer to it", async () => {
  const { calls, api } = fakeTelegram();
  await handleUpdate({ message: message({ text: "Ўзбекистон" }) }, api);
  await handleUpdate({ message: message({ text: "Oʻzbekiston" }) }, api);
  await handleUpdate({ message: message({ caption: "Салом", photo: [] }) }, api);
  assert.deepEqual(calls.map((call) => call.body.text), ["Oʻzbekiston", "Ўзбекистон", "Salom"]);
  assert.equal(calls[0].body.reply_parameters.message_id, 11);
  assert.deepEqual(buttons(calls[0])[0].copy_text, { text: "Oʻzbekiston" });
  assert.equal(buttons(calls[0])[1].callback_data, "to:latin-new");
});

test("the button changes the reply in place, from the original text", async () => {
  const { calls, api } = fakeTelegram();
  const shown = message({ message_id: 12, text: "Oʻzbekiston choyi", reply_to_message: message({ text: "Ўзбекистон чойи" }) });
  await handleUpdate({ callback_query: { id: "1", data: "to:latin-new", message: shown } }, api);
  assert.deepEqual(calls.map((call) => call.method), ["answerCallbackQuery", "editMessageText"]);
  assert.equal(calls[1].body.text, "Özbekiston çoyi");
  assert.equal(calls[1].body.message_id, 12);
  assert.deepEqual(buttons(calls[1])[0].copy_text, { text: "Özbekiston çoyi" });
  assert.equal(buttons(calls[1])[1].callback_data, "to:latin-old");
});

test("a text too long for the copy button is sent as a block Telegram can copy", async () => {
  const { calls, api } = fakeTelegram();
  const text = "а".repeat(257);
  await handleUpdate({ message: message({ text: text.slice(1) }) }, api);
  await handleUpdate({ message: message({ text }) }, api);
  const shown = message({ message_id: 12, reply_to_message: message({ text }) });
  await handleUpdate({ callback_query: { id: "1", data: "to:latin-new", message: shown } }, api);
  const [short, long, , edited] = calls;
  assert.equal(buttons(short)[0].copy_text.text.length, 256);
  assert.equal(short.body.entities, undefined);
  for (const call of [long, edited]) {
    assert.deepEqual(call.body.entities, [{ type: "pre", offset: 0, length: 257 }]);
    assert.ok(buttons(call).every((button: { copy_text?: unknown }) => !button.copy_text));
  }
});

test("a button whose original was deleted says so, and strange data does nothing", async () => {
  const { calls, api } = fakeTelegram();
  await handleUpdate({ callback_query: { id: "1", data: "to:latin-new", message: message({ text: "Salom" }) } }, api);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.show_alert, true);
  await handleUpdate({ callback_query: { id: "2", data: "to:klingon", message: message({ reply_to_message: message({ text: "Салом" }) }) } }, api);
  assert.equal(calls.length, 2);
});

test("a Word file comes back converted, under a new name", async () => {
  const { calls, api } = fakeTelegram(await wordFile("Салом дунё"));
  await handleUpdate({ message: message({ document: { file_id: "f", file_name: "Хат.docx", file_size: 900 } }) }, api);
  const sent = calls.at(-1)!;
  assert.equal(sent.method, "sendDocument");
  assert.equal(sent.body.document.name, "Хат_converted.docx");
  assert.equal(await readFileText(sent.body.document, "docx"), "Salom dunyo");
  assert.doesNotMatch(sent.body.caption, /soʻm/);
});

test("support is mentioned after some files, never after a text", async () => {
  const { calls, api } = fakeTelegram(new Blob(["Салом"]));
  await handleUpdate({ message: message({ message_id: 20, text: "Салом" }) }, api);
  await handleUpdate({ message: message({ message_id: 20, document: { file_id: "f", file_name: "a.txt", file_size: 9 } }) }, api);
  assert.equal(calls[0].body.text, "Salom");
  assert.match(calls.at(-1)!.body.caption, /soʻm/);
  assert.ok(buttons(calls.at(-1)!).some((button: { url?: string }) => button.url?.includes("/minnatdorchilik")));
});

test("files that cannot be converted are explained and not downloaded", async () => {
  const { calls, api } = fakeTelegram();
  for (const document of [
    { file_id: "f", file_name: "a.pdf", file_size: 9 },
    { file_id: "f", file_name: "a.doc", file_size: 9 },
    { file_id: "f", file_name: "a.zip", file_size: 9 },
    { file_id: "f", file_name: "a.docx", file_size: 11 * 1024 * 1024 },
    { file_id: "f" },
  ])
    await handleUpdate({ message: message({ document }) }, api);
  assert.deepEqual(calls.map((call) => call.method), Array(5).fill("sendMessage"));
  assert.match(calls[0].body.text, /PDF/);
  assert.match(calls[3].body.text, /10 MB/);
});

test("a damaged file is explained", async () => {
  const { calls, api } = fakeTelegram(new Blob(["not a zip"]));
  await handleUpdate({ message: message({ document: { file_id: "f", file_name: "a.docx", file_size: 9 } }) }, api);
  assert.match(calls.at(-1)!.body.text, /ochib boʻlmadi/);
});

test("a long text is cut at spaces and nothing is lost", async () => {
  const long = "ўзбек шеър ".repeat(700);
  const { calls, api } = fakeTelegram();
  await handleUpdate({ message: message({ text: long }) }, api);
  assert.ok(calls.length > 1);
  assert.ok(calls.every((call) => call.body.text.length <= 4096));
  assert.equal(calls.map((call) => call.body.text).join(""), "oʻzbek sheʼr ".repeat(700));
  assert.equal(calls.filter((call) => call.body.reply_markup).length, 1);
  assert.ok(calls.every((call) => call.body.entities[0].length === call.body.text.length));

  assert.deepEqual(splitMessage("😀😀😀", 3), ["😀", "😀", "😀"]);
  assert.deepEqual(splitMessage("abc", 3), ["abc"]);
});

test("start explains the bot; other things without text get a hint; groups are left alone", async () => {
  const { calls, api } = fakeTelegram();
  await handleUpdate({ message: message({ text: "/start" }) }, api);
  await handleUpdate({ message: message({ sticker: {} }) }, api);
  await handleUpdate({ message: message({ text: "123" }) }, api);
  assert.equal(calls.length, 3);
  assert.match(calls[0].body.text, /Yangi lotin alifbosi .*«Yangi lotinda»/);
  await handleUpdate({ message: message({ text: "Салом", chat: { id: -5, type: "supergroup" } }) }, api);
  await handleUpdate({ message: message({}) }, api);
  await handleUpdate({}, api);
  assert.equal(calls.length, 3);
});

test("a refusal by Telegram is swallowed, and the log never holds the token", async (t) => {
  const log = t.mock.method(console, "error", () => {});
  const refused = { ok: false, description: "Forbidden: bot was blocked by the user" };
  const { api } = fakeTelegram(undefined, { sendMessage: refused });
  await handleUpdate({ message: message({ text: "Салом" }) }, api);
  assert.ok(log.mock.callCount() > 0);
  assert.doesNotMatch(JSON.stringify(log.mock.calls.map((call) => call.arguments)), /123:TEST/);
});

test("only Telegram's own secret is accepted", () => {
  assert.ok(isFromTelegram(TOKEN, webhookSecret(TOKEN)));
  assert.ok(!isFromTelegram(TOKEN, null));
  assert.ok(!isFromTelegram(TOKEN, TOKEN));
  assert.ok(!isFromTelegram("456:OTHER", webhookSecret(TOKEN)));
});

test("setup sends texts within Telegram's limits", async () => {
  const { calls, api } = fakeTelegram();
  await setUpBot(TOKEN, api);
  const of = (method: string) => calls.find((call) => call.method === method)!.body;
  assert.equal(of("setWebhook").url, "https://www.kirillotin.uz/api/telegram");
  assert.match(of("setWebhook").secret_token, /^[\w-]{1,256}$/);
  assert.ok(of("setMyDescription").description.length <= 512);
  assert.ok(of("setMyShortDescription").short_description.length <= 120);
});

test("a small file with a huge document inside is sent to the site instead", async () => {
  const { calls, api } = fakeTelegram(await wordFile("а".repeat(31 * 1024 * 1024)));
  await handleUpdate({ message: message({ document: { file_id: "f", file_name: "a.docx", file_size: 9 } }) }, api);
  assert.equal(calls.at(-1)!.method, "sendMessage");
  assert.match(calls.at(-1)!.body.text, /saytda oʻgirishingiz mumkin/);
});
