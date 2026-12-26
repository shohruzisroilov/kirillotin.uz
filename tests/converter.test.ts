import { test } from "node:test";
import assert from "node:assert/strict";
import {
  convertText,
  cyrillicToLatin,
  detectScript,
  latinNewToLatinOld,
  latinOldToLatinNew,
  latinToCyrillic,
} from "../lib/converter.ts";
import { LOANWORDS } from "../lib/loanwords.ts";

const c2l = (s: string) => cyrillicToLatin(s);
const l2c = (s: string) => latinToCyrillic(s);

test("cyrillic → latin: basic letters and digraphs", () => {
  assert.equal(c2l("Тошкент шаҳри"), "Toshkent shahri");
  assert.equal(c2l("чой"), "choy");
  assert.equal(c2l("Ўзбекистон"), "Oʻzbekiston");
  assert.equal(c2l("ғалаба"), "gʻalaba");
  assert.equal(c2l("Хайр, ҳаво"), "Xayr, havo");
  assert.equal(c2l("қизил"), "qizil");
});

test("cyrillic → latin: е is ye at word start, after vowels and ъ/ь", () => {
  assert.equal(c2l("ер"), "yer");
  assert.equal(c2l("Ер"), "Yer");
  assert.equal(c2l("ейди"), "yeydi");
  assert.equal(c2l("поезд"), "poyezd");
  assert.equal(c2l("подъезд"), "podyezd");
  assert.equal(c2l("лекин"), "lekin");
  assert.equal(c2l("Тошкент"), "Toshkent");
  assert.equal(c2l("ЕР"), "YER");
});

test("cyrillic → latin: ц is s after consonants / word start, ts after vowels", () => {
  assert.equal(c2l("цирк"), "sirk");
  assert.equal(c2l("Цемент"), "Sement");
  assert.equal(c2l("милиция"), "militsiya");
  assert.equal(c2l("концерт"), "konsert");
});

test("cyrillic → latin: tutuq belgisi and soft sign", () => {
  assert.equal(c2l("маъно"), "maʼno");
  assert.equal(c2l("Альбом"), "Albom");
});

test("cyrillic → latin: no tutuq belgisi after oʻ (imlo qoidalari, 32-band)", () => {
  assert.equal(c2l("мўъжиза"), "moʻjiza");
  assert.equal(c2l("Мўътабар"), "Moʻtabar");
  assert.equal(c2l("мўътадил"), "moʻtadil");
  assert.equal(c2l("МЎЪЖИЗА"), "MOʻJIZA");
  assert.equal(convertText("мўъжиза", "cyrillic", "latin-new"), "möjiza");
});

test("cyrillic → latin: ъ before ё/ю/я stays after a vowel, drops after a consonant", () => {
  assert.equal(c2l("меъёр"), "meʼyor");
  assert.equal(c2l("маъюс"), "maʼyus");
  assert.equal(c2l("МЕЪЁР"), "MEʼYOR");
  assert.equal(c2l("объект"), "obyekt");
  assert.equal(c2l("съёмка"), "syomka");
  assert.equal(c2l("адъютант"), "adyutant");
});

test("cyrillic → latin: с + ҳ is sʼh, ш is sh", () => {
  assert.equal(c2l("Исҳоқ"), "Isʼhoq");
  assert.equal(c2l("асҳоб"), "asʼhob");
  assert.equal(c2l("ИСҲОҚ"), "ISʼHOQ");
  assert.equal(c2l("ислоҳ, ишонч"), "isloh, ishonch");
  // Without ʼ the new alphabet would turn it into Işoq.
  assert.equal(convertText("Исҳоқ", "cyrillic", "latin-new"), "Isʼhoq");
});

test("month names follow the official spelling in both directions", () => {
  const months: [string, string][] = [
    ["январь", "yanvar"], ["февраль", "fevral"], ["март", "mart"],
    ["апрель", "aprel"], ["май", "may"], ["июнь", "iyun"],
    ["июль", "iyul"], ["август", "avgust"], ["сентябрь", "sentabr"],
    ["октябрь", "oktabr"], ["ноябрь", "noyabr"], ["декабрь", "dekabr"],
  ];
  for (const [cyr, lat] of months) {
    assert.equal(c2l(cyr), lat);
    assert.equal(l2c(lat), cyr);
  }
  assert.equal(c2l("СЕНТЯБРЬ"), "SENTABR");
  assert.equal(l2c("SENTABR"), "СЕНТЯБРЬ");
  // ь is not written before a suffix.
  assert.equal(c2l("сентябрда"), "sentabrda");
  assert.equal(l2c("sentabrda"), "сентябрда");
});

test("latin → cyrillic: ъ comes back in the moʻjiza words only", () => {
  assert.equal(l2c("moʻjiza"), "мўъжиза");
  assert.equal(l2c("Mo'tabar"), "Мўътабар");
  assert.equal(l2c("MOʻJIZA"), "МЎЪЖИЗА");
  assert.equal(l2c("moʻl, moʻylov"), "мўл, мўйлов");
  assert.equal(convertText("möjiza", "latin-new", "cyrillic"), "мўъжиза");
  assert.equal(l2c("meʼyor"), "меъёр");
});

test("cyrillic → latin: uppercase words keep digraphs uppercase", () => {
  assert.equal(c2l("ШАҲАР"), "SHAHAR");
  assert.equal(c2l("ЧОЙ"), "CHOY");
  assert.equal(c2l("Шаҳар"), "Shahar");
  assert.equal(c2l("ЎЗБЕКИСТОН"), "OʻZBEKISTON");
});

test("latin → cyrillic: basic letters and digraphs", () => {
  assert.equal(l2c("Toshkent shahri"), "Тошкент шаҳри");
  assert.equal(l2c("choy"), "чой");
  assert.equal(l2c("qizil"), "қизил");
  assert.equal(l2c("Xayr, havo"), "Хайр, ҳаво");
  assert.equal(l2c("SHAHAR"), "ШАҲАР");
});

test("latin → cyrillic: all apostrophe variants for oʻ / gʻ", () => {
  for (const ap of ["ʻ", "'", "’", "‘", "`"]) {
    assert.equal(l2c(`O${ap}zbekiston`), "Ўзбекистон", `O${ap}zbekiston`);
    assert.equal(l2c(`to${ap}g${ap}ri`), "тўғри", `to${ap}g${ap}ri`);
  }
});

test("latin → cyrillic: yo'l / yo'q are й + ў, not ё", () => {
  assert.equal(l2c("yo'l"), "йўл");
  assert.equal(l2c("yoʻq"), "йўқ");
  assert.equal(l2c("Yo'l"), "Йўл");
  assert.equal(l2c("yoz"), "ёз");
});

test("latin → cyrillic: ye is е", () => {
  assert.equal(l2c("yer"), "ер");
  assert.equal(l2c("Yer"), "Ер");
  assert.equal(l2c("poyezd"), "поезд");
  assert.equal(l2c("yetti"), "етти");
  assert.equal(l2c("ekin"), "экин");
  assert.equal(l2c("lekin"), "лекин");
});

test("latin → cyrillic: ъ comes back in loanwords", () => {
  const words: [string, string][] = [
    ["obyekt", "объект"], ["Obyektiv", "Объектив"], ["subyekt", "субъект"],
    ["podyezd", "подъезд"], ["syezd", "съезд"], ["syomka", "съёмка"],
    ["konyunktura", "конъюнктура"], ["adyutant", "адъютант"],
    ["OBYEKT", "ОБЪЕКТ"],
  ];
  for (const [lat, cyr] of words) {
    assert.equal(l2c(lat), cyr);
    assert.equal(c2l(cyr), lat);
  }
  assert.equal(l2c("obyektlarni"), "объектларни");
  // Same letters, no ъ.
  assert.equal(l2c("syujet, poyezd, byudjet, yer"), "сюжет, поезд, бюджет, ер");
});

test("latin → cyrillic: ь comes back in loanwords", () => {
  const words: [string, string][] = [
    ["kompyuter", "компьютер"], ["albom", "альбом"], ["film", "фильм"],
    ["karyera", "карьера"], ["Vasilyev", "Васильев"], ["intervyu", "интервью"],
    ["bulyon", "бульон"], ["parol", "пароль"], ["neft", "нефть"],
    ["KOMPYUTER", "КОМПЬЮТЕР"], ["ROL", "РОЛЬ"], ["Myanma", "Мьянма"], ["Syezd", "Съезд"],
  ];
  for (const [lat, cyr] of words) {
    assert.equal(l2c(lat), cyr);
    assert.equal(c2l(cyr), lat);
  }
  assert.equal(l2c("kompyuterlarda, albomni"), "компьютерларда, альбомни");
  // ь at the end of a word is not written before a suffix.
  assert.equal(l2c("rollar, neftni, parolim"), "роллар, нефтни, паролим");
  assert.equal(l2c("'film', 'rol'"), "'фильм', 'роль'");
});

test("latin → cyrillic: ц comes back in loanwords", () => {
  const words: [string, string][] = [
    ["funksiya", "функция"], ["Aksiya", "Акция"], ["korrupsiya", "коррупция"],
    ["konferensiya", "конференция"], ["inyeksiya", "инъекция"], ["auksion", "аукцион"],
    ["operatsion", "операцион"], ["konsert", "концерт"], ["sirk", "цирк"],
    ["litsey", "лицей"], ["protsent", "процент"], ["pitsa", "пицца"],
    ["assotsiatsiya", "ассоциация"], ["mediatsentr", "медиацентр"], ["leysin", "лейцин"],
  ];
  for (const [lat, cyr] of words) {
    assert.equal(l2c(lat), cyr);
    assert.equal(c2l(cyr), lat);
  }
  // People also type "ts" where the rules give "s".
  assert.equal(l2c("kontsert, tsirk, tsex"), "концерт, цирк, цех");
  // с stays с.
  assert.equal(
    l2c("pensiya, vakansiya, versiya, refleksiya, tavsiya, jinsiyat"),
    "пенсия, вакансия, версия, рефлексия, тавсия, жинсият"
  );
});

test("latin → cyrillic: names and everyday loanwords", () => {
  const words: [string, string][] = [
    ["Olga", "Ольга"], ["Igor", "Игорь"], ["Ilya", "Илья"], ["Darya", "Дарья"], ["Nyu-York", "Нью-Йорк"],
    ["statya", "статья"], ["sekretar", "секретарь"], ["tyurma", "тюрьма"], ["yogurt", "йогурт"],
  ];
  for (const [lat, cyr] of words) {
    assert.equal(l2c(lat), cyr);
    assert.equal(c2l(cyr), lat);
  }
  // Native words that begin the same way.
  assert.equal(l2c("olgan, olgach, Ilyos, daryo, nyuans"), "олган, олгач, Илёс, дарё, нюанс");
});

test("бюджет is budjet, and the older byudjet is still read", () => {
  assert.equal(c2l("бюджет, Бюджетнинг, БЮДЖЕТ, бюро"), "budjet, Budjetning, BUDJET, byuro");
  assert.equal(l2c("budjet, Budjetdan, BUDJET, byudjet"), "бюджет, Бюджетдан, БЮДЖЕТ, бюджет");
});

test("МЧЖ is MChJ, other abbreviations keep whole capitals", () => {
  assert.equal(c2l("«Нур» МЧЖ, МЧЖнинг, АҚШ, ЧОЙ"), "«Nur» MChJ, MChJning, AQSH, CHOY");
  assert.equal(convertText("МЧЖ", "cyrillic", "latin-new"), "MÇJ");
  assert.equal(l2c("MChJ, MCHJ"), "МЧЖ, МЧЖ");
});

test("years and dates take a hyphen in Latin and none in Cyrillic", () => {
  const toLatin = (text: string) => convertText(text, "cyrillic", "latin-old");
  const toCyrillic = (text: string) => convertText(text, "latin-old", "cyrillic");
  const pairs: [string, string][] = [
    ["2026 йил 1 сентябрь", "2026-yil 1-sentabr"], ["1991 йилнинг 5 майида", "1991-yilning 5-mayida"],
    ["60 йиллар, 2020 йилги", "60-yillar, 2020-yilgi"], ["31 декабрда", "31-dekabrda"],
  ];
  for (const [cyr, lat] of pairs) {
    assert.equal(toLatin(cyr), lat);
    assert.equal(toCyrillic(lat), cyr);
  }
  // Amounts, and words that only begin like a month.
  assert.equal(toLatin("25 йил ишлади, 5 марта, 3 майдон, 12000 йил"), "25 yil ishladi, 5 marta, 3 maydon, 12000 yil");
  assert.equal(toCyrillic("7-sinf, 12-uy"), "7-синф, 12-уй");
});

test("latin → cyrillic: native words that look like loanwords stay as they are", () => {
  assert.equal(
    l2c("belgi, belgilar, sirka, pulsiz, olgan, sulton, talqin, alfavit"),
    "белги, белгилар, сирка, пулсиз, олган, султон, талқин, алфавит"
  );
});

test("every listed loanword survives cyrillic → latin → cyrillic", () => {
  for (const word of LOANWORDS) {
    // Some stems are also the start of a whole word in ь: циркул / циркуль.
    const back = l2c(c2l(word));
    assert.ok(back === word || back === word + "ь", `${word} → ${c2l(word)} → ${back}`);
  }
});

test("latin → cyrillic: t+s in verb forms stays тс, -tsiya is ция", () => {
  assert.equal(l2c("ketsa"), "кетса");
  assert.equal(l2c("aytsam"), "айтсам");
  assert.equal(l2c("militsiya"), "милиция");
});

test("latin → cyrillic: apostrophe is ъ only between letters", () => {
  assert.equal(l2c("ma'no"), "маъно");
  assert.equal(l2c("maʼno"), "маъно");
  assert.equal(l2c("'salom'"), "'салом'");
  assert.equal(l2c("Is'hoq"), "Исҳоқ");
});

test("latin old ↔ new", () => {
  assert.equal(latinOldToLatinNew("Oʻzbekiston shahri choy"), "Özbekiston şahri çoy");
  assert.equal(latinOldToLatinNew("O‘zbek"), "Özbek");
  assert.equal(latinNewToLatinOld("Özbekiston şahri çoy"), "Oʻzbekiston shahri choy");
  assert.equal(latinNewToLatinOld("ŞAHAR"), "SHAHAR");
});

test("detectScript", () => {
  assert.equal(detectScript("Салом"), "cyrillic");
  assert.equal(detectScript("Salom"), "latin-old");
  assert.equal(detectScript("Özbek"), "latin-new");
});

test("round trip cyrillic → latin → cyrillic for a real sentence", () => {
  const src = "Ўзбекистон — ер юзидаги энг гўзал юрт. Йўл узоқ, лекин маъноли.";
  const lat = convertText(src, "cyrillic", "latin-old");
  assert.equal(
    lat,
    "Oʻzbekiston — yer yuzidagi eng goʻzal yurt. Yoʻl uzoq, lekin maʼnoli."
  );
  assert.equal(convertText(lat, "latin-old", "cyrillic"), src);
});

test("empty and same-script input is returned unchanged", () => {
  assert.equal(convertText("", "cyrillic", "latin-old"), "");
  assert.equal(convertText("abc", "latin-old", "latin-old"), "abc");
});
