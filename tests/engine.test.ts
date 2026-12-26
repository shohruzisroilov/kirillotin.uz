import { test } from "node:test";
import assert from "node:assert/strict";
import { convertText, detectDirection, detectScript, sourceScriptFor, type Script } from "../lib/converter.ts";

const toCyr = (s: string) => convertText(s, "latin-old", "cyrillic");
const toLat = (s: string) => convertText(s, "cyrillic", "latin-old");
const SCRIPTS: Script[] = ["cyrillic", "latin-old", "latin-new"];

function eachDirection(check: (from: Script, to: Script) => void) {
  for (const from of SCRIPTS) for (const to of SCRIPTS) if (from !== to) check(from, to);
}

test("every Uzbek Cyrillic letter has a Latin form, in both cases", () => {
  const table: Record<string, string> = {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "ye", ё: "yo", ж: "j", з: "z", и: "i",
    й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t",
    у: "u", ф: "f", х: "x", ц: "s", ч: "ch", ш: "sh", ъ: "ʼ", ь: "", э: "e", ю: "yu",
    я: "ya", ў: "oʻ", қ: "q", ғ: "gʻ", ҳ: "h",
  };
  assert.equal(Object.keys(table).length, 35);
  for (const [cyr, lat] of Object.entries(table)) {
    assert.equal(toLat(cyr), lat);
    assert.equal(toLat(cyr.toUpperCase()), lat.charAt(0).toUpperCase() + lat.slice(1));
  }
});

test("every Uzbek Latin letter and digraph has a Cyrillic form", () => {
  const table: Record<string, string> = {
    a: "а", b: "б", d: "д", e: "э", f: "ф", g: "г", h: "ҳ", i: "и", j: "ж", k: "к",
    l: "л", m: "м", n: "н", o: "о", p: "п", q: "қ", r: "р", s: "с", t: "т", u: "у",
    v: "в", x: "х", y: "й", z: "з", oʻ: "ў", gʻ: "ғ", sh: "ш", ch: "ч", ng: "нг",
    yo: "ё", yu: "ю", ya: "я", ye: "е",
  };
  for (const [lat, cyr] of Object.entries(table)) assert.equal(toCyr(lat), cyr, lat);
  assert.equal(toCyr("SH Sh sh CH Ch ch"), "Ш Ш ш Ч Ч ч");
  assert.equal(toCyr("singil, menga, tong"), "сингил, менга, тонг");
});

test("a text that ends in yo is ё, with or without a full stop", () => {
  assert.equal(toCyr("dunyo"), "дунё");
  assert.equal(toCyr("dunyo."), "дунё.");
  assert.equal(toCyr("yo"), "ё");
  assert.equal(toCyr("yoʻ"), "йў");
});

test("links, e-mails, usernames, domains and file names stay as typed", () => {
  const kept = [
    "https://www.kirillotin.uz/blog?a=1&b=2#shart", "http://uz.wikipedia.org/wiki/Oʻzbek_alifbosi",
    "www.kun.uz/yangiliklar", "info.shahar@example.co.uz", "@Shohruz_Isroilov", "kirillotin.uz",
    "Kun.uz", "hisobot-2026.docx", ".pdf",
    "t.me/kirillotin", "wa.me/998901234567", "youtu.be/dQw4w9", "bit.ly/3xYz", "instagram.com/kunuz",
  ];
  for (const part of kept) {
    assert.equal(toCyr(`manzil ${part} shu`), `манзил ${part} шу`);
    assert.equal(convertText(`manzil ${part} shu`, "latin-old", "latin-new"), `manzil ${part} şu`);
  }
  assert.equal(toLat("сайт https://сайт.уз/йўл шу"), "sayt https://сайт.уз/йўл shu");
  assert.equal(toCyr("(kirillotin.uz), kun.uz."), "(kirillotin.uz), kun.uz.");
  assert.equal(toCyr("va/yoki, kg/m, Salom.Men/siz"), "ва/ёки, кг/м, Салом.Мен/сиз");
  // A missing space after a full stop is not a domain.
  assert.equal(toCyr("keldi.Men ketdim"), "келди.Мен кетдим");
});

test("HTML tags and entities stay, the text inside them is converted", () => {
  assert.equal(toCyr('<a href="/shahar">shahar</a>&nbsp;<b>bosh</b><br/>'), '<a href="/shahar">шаҳар</a>&nbsp;<b>бош</b><br/>');
  assert.equal(toCyr("5 < 7 va 9 > 3"), "5 < 7 ва 9 > 3");
});

test("roman numerals stay Latin, initials do not", () => {
  assert.equal(toCyr("XXI asr, XIX-asr, IV bob, V sinf, X asr"), "XXI аср, XIX-аср, IV боб, V синф, X аср");
  assert.equal(toCyr("I. Karimov, V. Vohidov"), "И. Каримов, В. Воҳидов");
  assert.equal(toCyr("XIVA, VILOYAT"), "ХИВА, ВИЛОЯТ");
});

test("all apostrophe marks work for oʻ, gʻ and the tutuq belgisi", () => {
  for (const ap of "'ʻ’‘`ʼ´′") {
    assert.equal(toCyr(`o${ap}g${ap}il`), "ўғил", ap);
    assert.equal(toCyr(`ma${ap}no`), "маъно", ap);
    assert.equal(convertText(`O${ap}G${ap}IL`, "latin-old", "latin-new"), "ÖĞIL", ap);
  }
  assert.equal(toCyr("U 'salom' dedi, 5' uzunlik"), "У 'салом' деди, 5' узунлик");
});

test("letters stored with a separate accent are read as one letter", () => {
  assert.equal(toLat("и\u0306ул, Е\u0308ш, у\u0306збек"), "yul, Yosh, oʻzbek");
  assert.equal(convertText("O\u0308zbek s\u0327ahar", "latin-new", "latin-old"), "Oʻzbek shahar");
  // Any other accent is kept.
  assert.equal(toLat("за\u0301мок"), "za\u0301mok");
});

test("new latin → latin keeps whole-word capitals next to Ö and Ğ", () => {
  assert.equal(convertText("BÖŞ, ÖÇ, Şahar", "latin-new", "latin-old"), "BOʻSH, OʻCH, Shahar");
});

test("everything that is not a letter survives in every direction", () => {
  const kept = "  12.05.2026, 10:30 — 5% (№7) «»\n\n\t😀 👨‍👩‍👧 $ € 漢字 ₩\r\n  ";
  eachDirection((from, to) => assert.equal(convertText(kept, from, to), kept, `${from} → ${to}`));
});

test("empty and whitespace-only text is unchanged in every direction", () => {
  eachDirection((from, to) => {
    for (const s of ["", "   ", "\n\n", "\t \n"]) assert.equal(convertText(s, from, to), s);
  });
});

test("unknown letters are kept, not dropped", () => {
  assert.equal(toLat("Ӯ ҷ ә"), "Ӯ ҷ ә");
  assert.equal(toCyr("ñ ß"), "ñ ß");
});

test("foreign names are never half converted", () => {
  const kept = "WhatsApp, Microsoft Excel, COVID-19, CV, Facebookda, YouTube, Google Chrome, iPhone, Wi-Fi, PDF, Coca";
  assert.equal(toCyr(kept), kept);
  assert.equal(toCyr("'Windows' dasturi, PDF fayl"), "'Windows' дастури, PDF файл");
  assert.equal(toCyr("choy, CHOY, Chorshanba, Vali"), "чой, ЧОЙ, Чоршанба, Вали");
});

test("mixed text: words already in the target script stay", () => {
  assert.equal(toLat("Бу Windows дастури"), "Bu Windows dasturi");
});

test("paragraphs convert the same way together and one by one", () => {
  const paragraphs = ["Ер юзи кенг.", "Маъно ва сўз.", "Циркда концерт."];
  assert.equal(toLat(paragraphs.join("\n\n")), paragraphs.map(toLat).join("\n\n"));
});

test("converting twice gives the same text as once", () => {
  const lat = toLat("Ўзбекистон — маъноли сўз, Исҳоқ, меъёр.");
  assert.equal(toLat(lat), lat);
  const cyr = toCyr("Oʻzbekiston — maʼnoli soʻz.");
  assert.equal(toCyr(cyr), cyr);
});

test("known losses: these spellings do not come back", () => {
  // Uzbek Latin writes щ as sh and has no ы.
  assert.equal(toCyr(toLat("борщ")), "борш");
  assert.equal(toCyr(toLat("Крылов")), "Крилов");
});

test("long text converts quickly and correctly", () => {
  const n = 4000;
  const line = "Oʻzbekiston mustaqil davlat, kompyuter va konsert. ";
  const start = performance.now();
  const out = toCyr(line.repeat(n));
  const ms = performance.now() - start;
  assert.equal(out, "Ўзбекистон мустақил давлат, компьютер ва концерт. ".repeat(n));
  assert.ok(ms < 5000, `${line.length * n} characters took ${Math.round(ms)} ms`);
});

test("detectScript ignores a few foreign letters", () => {
  assert.equal(detectScript("Toshkent shahridagi mаktab"), "latin-old");
  assert.equal(detectScript("Microsoft Office дастури"), "cyrillic");
  assert.equal(detectScript("12345"), "latin-old");
});

test("sourceScriptFor follows the text but keeps a choice the text does not contradict", () => {
  assert.equal(sourceScriptFor("Салом", "latin-old"), "cyrillic");
  assert.equal(sourceScriptFor("Salom", "cyrillic"), "latin-old");
  assert.equal(sourceScriptFor("şahar", "cyrillic"), "latin-new");
  // Digits and signs say nothing about the alphabet.
  assert.equal(sourceScriptFor("12 - 5", "cyrillic"), "cyrillic");
  // "kitob" is spelled the same in both Latin alphabets, "shahar" is not.
  assert.equal(sourceScriptFor("kitob", "latin-new"), "latin-new");
  assert.equal(sourceScriptFor("shahar", "latin-new"), "latin-old");
  assert.equal(sourceScriptFor("kitob", "latin-old"), "latin-old");
});

test("detectDirection keeps a sensible target and flips the others", () => {
  assert.deepEqual(detectDirection("Салом", "cyrillic", "latin-new"), { from: "cyrillic", to: "latin-new" });
  assert.deepEqual(detectDirection("Salom", "cyrillic", "latin-old"), { from: "latin-old", to: "cyrillic" });
  // The new alphabet is always chosen on purpose, so the other script does not undo it.
  assert.deepEqual(detectDirection("Shahar", "cyrillic", "latin-new"), { from: "latin-old", to: "latin-new" });
  assert.deepEqual(detectDirection("Шаҳар", "latin-old", "latin-new"), { from: "cyrillic", to: "latin-new" });
  assert.deepEqual(detectDirection("şahar", "latin-old", "latin-new"), { from: "latin-new", to: "cyrillic" });
});
