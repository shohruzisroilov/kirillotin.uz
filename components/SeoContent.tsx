"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { Locale } from "@/lib/translations";

export function SeoContent() {
  const { locale, t } = useLanguage();

  const rules = LOCALIZED_RULES[locale] || LOCALIZED_RULES["uz-cyr"];

  return (
    <div className="space-y-24 sm:space-y-32">
      {/* Harflar jadvali: letter specimen grid */}
      <section id="harflar" aria-labelledby="harflar-heading" className="scroll-mt-20">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-6 items-end">
          <div>
            <p className="eyebrow">{t("seoAlphabetEyebrow")}</p>
            <h2 id="harflar-heading" className="h-section mt-2.5">
              {t("seoAlphabetTitle")}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400 max-w-prose leading-relaxed">
              {t("seoAlphabetDesc")}
            </p>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-2">
            <span className="font-display text-base text-slate-900 dark:text-slate-50">Ў</span>
            {t("seoThCyr")}
            <span aria-hidden>→</span>
            <span className="font-display italic text-base text-primary-700 dark:text-primary-300">Oʻ</span>
            {t("seoThLat")}
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-px rounded-[20px] overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-800">
          {LETTER_TABLE.map((row) => {
            const special = SPECIAL_LETTERS.has(row.cyr);
            return (
              <div
                key={row.cyr}
                className={`flex flex-col justify-between gap-3 p-3 sm:p-4 min-h-[118px] ${
                  special ? "bg-primary-50 dark:bg-primary-950/50" : "bg-white dark:bg-slate-900"
                }`}
              >
                <dt className="font-display text-[1.65rem] sm:text-3xl leading-none text-slate-900 dark:text-slate-50">
                  {row.cyr}
                </dt>
                <dd>
                  <span className="block font-display italic text-lg leading-none text-primary-700 dark:text-primary-300">
                    {row.lat}
                  </span>
                  <span className="block mt-1.5 text-[11px] leading-tight text-slate-500 dark:text-slate-400 truncate">
                    {row.exCyr} → {row.exLat}
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      {/* Qoidalar */}
      <section id="qoidalar" aria-labelledby="qoidalar-heading" className="scroll-mt-20">
        <p className="eyebrow">{t("seoRulesEyebrow")}</p>
        <h2 id="qoidalar-heading" className="h-section mt-2.5 max-w-3xl">
          {t("seoRulesTitle")}
        </h2>

        <ol className="mt-10 grid md:grid-cols-2 gap-x-12">
          {rules.map((rule, i) => (
            <li key={rule.title} className="border-t border-slate-300 dark:border-slate-700 py-6 grid grid-cols-[2.25rem_1fr] gap-x-3">
              <span className="font-display text-lg text-slate-400 dark:text-slate-600 tabular leading-7">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg font-semibold leading-7 text-slate-900 dark:text-slate-50">{rule.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{rule.text}</p>
                {rule.examples && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {rule.examples.map((ex) => (
                      <li
                        key={ex}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-display text-[15px] text-slate-800 dark:text-slate-200"
                      >
                        {ex}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Haqida / Tarix */}
      <section id="haqida" aria-labelledby="haqida-heading" className="scroll-mt-20 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-8 lg:gap-16">
        <div>
          <p className="eyebrow">{t("seoHistoryEyebrow")}</p>
          <h2 id="haqida-heading" className="h-section mt-2.5">
            {t("seoHistoryTitle")}
          </h2>
        </div>

        <div className="prose prose-base sm:prose-lg dark:prose-invert max-w-prose prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-p:leading-relaxed prose-a:text-primary-700 dark:prose-a:text-primary-300 prose-a:underline-offset-4 prose-strong:text-slate-900 dark:prose-strong:text-slate-50">
          {locale === "uz-cyr" && (
            <>
              <p>
                Ўзбек тили XX асрда бир неча марта алифбосини алмаштирган: 1929 йилгача араб ёзуви, 1929–1940 йилларда лотин ёзуви, 1940 йилдан эса кирил алифбоси қўлланилган. 1993 йилдан бошлаб Ўзбекистон яна лотин ёзувига ўтиш босқичини бошлади.
              </p>
              <p>
                Бугунги кунда расмий ҳужжатлар ва дарсликлар лотинда юритилса-да, кўплаб китоб ва манбаларда кирил ёзуви сақланиб қолган. Шу сабабли <span className="font-semibold text-slate-900 dark:text-white">кирил лотин</span> ва <span className="font-semibold text-slate-900 dark:text-white">лотин кирил</span> ўгириш воситаларига эҳтиёж доимий юқори.
              </p>
              <p>
                <strong>Kirillotin.uz</strong> — ўзбек тили учун бепул онлайн транслитерация (Uzbek Cyrillic ↔ Latin transliteration) платформаси. Сайт орқали матн, <code>.txt</code> ва{" "}
                <Link href="/blog/docx-faylni-konvertatsiya-qilish" className="underline">.docx файлларни</Link>{" "}
                браузернинг ўзида серверга юбормасдан 100% махфий ўгириш мумкин.
              </p>
              <p>
                Алгоритм{" "}
                <Link href="/blog/uzbek-alifbosi-qoidalari" className="underline">ўзбек лотин алифбоси қоидалари</Link>{" "}
                ҳамда{" "}
                <Link href="/blog/yangi-lotin-alifbosi-islohoti" className="underline">янги лотин ислоҳоти</Link>{" "}
                талаблари асосида{" "}
                <Link href="/blog/apostrof-qachon-ishlatiladi" className="underline">апостроф</Link>,{" "}
                <Link href="/blog/x-va-h-farqi" className="underline">Х ва Ҳ</Link>, Ye/E, Ё, Ю, Я ва Ц ҳарфларини аниқ ўгиради.
              </p>
            </>
          )}

          {locale === "uz-lat" && (
            <>
              <p>
                O&apos;zbek tili XX asrda bir necha bor alifbosini almashtirdi: 1929-yilgacha arab yozuvi, 1929–1940-yillarda lotin, 1940-yildan esa kiril (Cyrillic) yozuvi ishlatilgan. 1993-yildan boshlab O&apos;zbekiston rasman lotin (Latin) alifbosiga o&apos;tishni boshladi.
              </p>
              <p>
                Bugun davlat hujjatlari va darsliklar lotin yozuvida yuritiladi, ammo ko&apos;plab kitoblar va matnlar hali ham kiril yozuvida uchraydi. Shu sababli tezkor <span className="font-semibold text-slate-900 dark:text-white">lotin kiril</span> va <span className="font-semibold text-slate-900 dark:text-white">kiril lotin</span> transliteratsiyasi har kuni kerak bo&apos;ladi.
              </p>
              <p>
                <strong>Kirillotin.uz</strong> — matn va hujjatlarni <span className="font-semibold text-slate-900 dark:text-white">kirildan lotinga</span> hamda lotindan kirilga o&apos;giruvchi bepul Uzbek Cyrillic to Latin transliteration vositasi. Barcha amallar brauzeringizda bajariladi va{" "}
                <Link href="/blog/docx-faylni-konvertatsiya-qilish" className="underline">.docx Word fayllari</Link>{" "}
                formatlashini buzmaydi.
              </p>
              <p>
                Konvertor{" "}
                <Link href="/blog/uzbek-alifbosi-qoidalari" className="underline">o&apos;zbek lotin alifbosi qoidalari</Link>{" "}
                va{" "}
                <Link href="/blog/yangi-lotin-alifbosi-islohoti" className="underline">2021-yil yangi lotin loyihasi</Link>{" "}
                bo&apos;yicha{" "}
                <Link href="/blog/apostrof-qachon-ishlatiladi" className="underline">apostrof</Link>,{" "}
                <Link href="/blog/x-va-h-farqi" className="underline">X va H harflari</Link>, Ye/E, Yo, Yu, Ya va Ts qoidalarini aniq bajaradi.
              </p>
            </>
          )}

          {locale === "ru" && (
            <>
              <p>
                Узбекский язык в XX веке сменил несколько алфавитов: до 1929 года применялась арабская вязь, в 1929–1940 годах — латиница (Latin), а с 1940 года — кириллица (Cyrillic). С 1993 года начался переход обратно на узбекскую латиницу.
              </p>
              <p>
                Сегодня в Узбекистане используются оба алфавита: государственные документы публикуются на латинице, тогда как многие книги и сайты сохраняют кириллицу. Поэтому онлайн-конвертер кириллицы в латиницу необходим для ежедневной работы.
              </p>
              <p>
                <strong>Kirillotin.uz</strong> — бесплатный сервис узбекской транслитерации (transliteration) в реальном времени. Переводите текст, <code>.txt</code> и{" "}
                <Link href="/blog/docx-faylni-konvertatsiya-qilish" className="underline">документы Word (.docx)</Link>{" "}
                напрямую в браузере без отправки данных на сервер.
              </p>
              <p>
                Алгоритм учитывает{" "}
                <Link href="/blog/uzbek-alifbosi-qoidalari" className="underline">правила узбекской латиницы</Link>,{" "}
                <Link href="/blog/apostrof-qachon-ishlatiladi" className="underline">апостроф (Oʻ, Gʻ)</Link>,{" "}
                <Link href="/blog/x-va-h-farqi" className="underline">различие Х и Ҳ</Link> и{" "}
                <Link href="/blog/yangi-lotin-alifbosi-islohoti" className="underline">новый проект алфавита 2021</Link>.
              </p>
            </>
          )}

          {locale === "en" && (
            <>
              <p>
                The Uzbek language changed scripts several times in the 20th century: Arabic script until 1929, Latin script from 1929 to 1940, and Cyrillic script from 1940 onward. After 1993, Uzbekistan initiated a gradual transition back to the Latin alphabet.
              </p>
              <p>
                Today, both Uzbek Cyrillic and Uzbek Latin scripts are actively used across government documents, education, media, and business, creating daily demand for accurate Cyrillic to Latin and Latin to Cyrillic transliteration.
              </p>
              <p>
                <strong>Kirillotin.uz</strong> provides free, instant Uzbek transliteration directly inside your browser. Convert plain text, <code>.txt</code>, and{" "}
                <Link href="/blog/docx-faylni-konvertatsiya-qilish" className="underline">Microsoft Word (.docx) files</Link>{" "}
                while keeping fonts, tables, and styles intact with zero server uploads.
              </p>
              <p>
                Our converter supports Traditional Latin (1995) and{" "}
                <Link href="/blog/yangi-lotin-alifbosi-islohoti" className="underline">New Latin (2021)</Link>, accurately handling{" "}
                <Link href="/blog/apostrof-qachon-ishlatiladi" className="underline">apostrophes</Link>,{" "}
                <Link href="/blog/x-va-h-farqi" className="underline">X vs H</Link>, contextual E/Ye, Yo, Yu, Ya, and Ts rules.
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

/** Letters where Uzbek differs from Russian Cyrillic. */
const SPECIAL_LETTERS = new Set(["Ў ў", "Қ қ", "Ғ ғ", "Ҳ ҳ"]);

const LETTER_TABLE = [
  { cyr: "А а", lat: "A a", exCyr: "Ака", exLat: "Aka" },
  { cyr: "Б б", lat: "B b", exCyr: "Бола", exLat: "Bola" },
  { cyr: "В в", lat: "V v", exCyr: "Вақт", exLat: "Vaqt" },
  { cyr: "Г г", lat: "G g", exCyr: "Гул", exLat: "Gul" },
  { cyr: "Д д", lat: "D d", exCyr: "Дўст", exLat: "Doʻst" },
  { cyr: "Е е", lat: "E / Ye", exCyr: "Ер, Сел", exLat: "Yer, Sel" },
  { cyr: "Ё ё", lat: "Yo", exCyr: "Ёш", exLat: "Yosh" },
  { cyr: "Ж ж", lat: "J j", exCyr: "Жон", exLat: "Jon" },
  { cyr: "З з", lat: "Z z", exCyr: "Заҳмат", exLat: "Zahmat" },
  { cyr: "И и", lat: "I i", exCyr: "Иш", exLat: "Ish" },
  { cyr: "Й й", lat: "Y y", exCyr: "Йўл", exLat: "Yoʻl" },
  { cyr: "К к", lat: "K k", exCyr: "Китоб", exLat: "Kitob" },
  { cyr: "Л л", lat: "L l", exCyr: "Лола", exLat: "Lola" },
  { cyr: "М м", lat: "M m", exCyr: "Меҳр", exLat: "Mehr" },
  { cyr: "Н н", lat: "N n", exCyr: "Нон", exLat: "Non" },
  { cyr: "О о", lat: "O o", exCyr: "Ота", exLat: "Ota" },
  { cyr: "П п", lat: "P p", exCyr: "Пахта", exLat: "Paxta" },
  { cyr: "Р р", lat: "R r", exCyr: "Раҳмат", exLat: "Rahmat" },
  { cyr: "С с", lat: "S s", exCyr: "Севги", exLat: "Sevgi" },
  { cyr: "Т т", lat: "T t", exCyr: "Тошкент", exLat: "Toshkent" },
  { cyr: "У у", lat: "U u", exCyr: "Уй", exLat: "Uy" },
  { cyr: "Ф ф", lat: "F f", exCyr: "Фарзанд", exLat: "Farzand" },
  { cyr: "Х х", lat: "X x", exCyr: "Хайр", exLat: "Xayr" },
  { cyr: "Ц ц", lat: "S / Ts", exCyr: "Цех", exLat: "Sex" },
  { cyr: "Ч ч", lat: "Ch", exCyr: "Чой", exLat: "Choy" },
  { cyr: "Ш ш", lat: "Sh", exCyr: "Шаҳар", exLat: "Shahar" },
  { cyr: "Ъ ъ", lat: "ʼ", exCyr: "Маъно", exLat: "Maʼno" },
  { cyr: "Ь ь", lat: "(тушади)", exCyr: "Конький", exLat: "Konkiy" },
  { cyr: "Э э", lat: "E e", exCyr: "Эшик", exLat: "Eshik" },
  { cyr: "Ю ю", lat: "Yu", exCyr: "Юлдуз", exLat: "Yulduz" },
  { cyr: "Я я", lat: "Ya", exCyr: "Ярим", exLat: "Yarim" },
  { cyr: "Ў ў", lat: "Oʻ", exCyr: "Ўзбек", exLat: "Oʻzbek" },
  { cyr: "Қ қ", lat: "Q", exCyr: "Қалам", exLat: "Qalam" },
  { cyr: "Ғ ғ", lat: "Gʻ", exCyr: "Ғоя", exLat: "Gʻoya" },
  { cyr: "Ҳ ҳ", lat: "H", exCyr: "Ҳаво", exLat: "Havo" },
];

const LOCALIZED_RULES: Record<Locale, { title: string; text: string; examples?: string[] }[]> = {
  "uz-cyr": [
    {
      title: "Апостроф (') ишлатиш",
      text: "Ўзбек лотин алифбосида апостроф иккита асосий вазифани бажаради: 'O ва 'G ҳарфларининг бир қисми сифатида ва унлидан кейин қаттиқ талаффуз учун.",
      examples: ["Ўзбек → O'zbek", "Маъно → Ma'no", "Сирғалмоқ → Sirg'almoq", "Ғалаба → G'alaba"],
    },
    {
      title: "Ш, Ч, Нг — иккита ҳарф билан ёзилади",
      text: "Кирил алифбосидаги битта ҳарф Ш, Ч ва Нг лотин ёзувида иккита ҳарф билан ифодаланади: Sh, Ch, Ng. Бу ҳарфларни ёзишда катта-кичик жиҳат тўғри сақланиши керак (мисол: SHAHAR эмас, Shahar).",
      examples: ["Шаҳар → Shahar", "Чой → Choy", "Сингил → Singil"],
    },
    {
      title: "Е ҳарфининг икки талаффузи",
      text: "Кирил Е ҳарфи сўз бошида ва унлидан кейин 'Ye' деб ўгирилади, ундошдан кейин эса фақат 'E' бўлади. Бу ўзбек тилидаги энг кўп хато қилинадиган қоидалардан бири.",
      examples: ["Ер → Yer", "Емак → Yemak", "Мен → Men", "Кел → Kel"],
    },
    {
      title: "Ё, Ю, Я — доимо иккита ҳарф",
      text: "Ё, Ю, Я ҳарфлари ҳар доим Yo, Yu, Ya шаклида ёзилади (қаерда келишидан қатъий назар). Сўз ўртасида ҳам бирлашмайди.",
      examples: ["Ёш → Yosh", "Юлдуз → Yulduz", "Ярим → Yarim", "Дарё → Daryo"],
    },
    {
      title: "Х ва Ҳ — иккита ҳар хил товуш",
      text: "Кирил Х ҳарфи лотинда X билан, Ҳ эса H билан ёзилади. Бу икки ҳарфни адаштириш — энг кенг тарқалган хато. Талаффузда ҳам фарқ бор: Х — қаттиқ, Ҳ — юмшоқ.",
      examples: ["Хайр → Xayr", "Ҳаво → Havo", "Хато → Xato", "Ҳалол → Halol"],
    },
    {
      title: "Ц ҳарфининг ўгирилиши",
      text: "Кирил Ц ҳарфи сўз бошида ва унлидан кейин 'S' деб, ундошдан кейин эса 'Ts' деб ёзилади. Бу асосан рус тилидан кирган сўзларда учрайди.",
      examples: ["Цемент → Sement", "Цирк → Sirk", "Концерт → Konsert"],
    },
    {
      title: "Ь ҳарфи тушиб қолади",
      text: "Кирилдаги юмшоқлик белгиси (Ь) лотинда ҳеч қандай белги билан ифодаланмайди — оддийгина тушиб қолади. Сўзнинг қолган қисми ёзилаверади.",
      examples: ["Конький → Konkiy", "Альбом → Albom"],
    },
    {
      title: "Бош ҳарфлар ва тиниш белгилари",
      text: "Конвертация жараёнида бош ҳарфлар, тиниш белгилари (нуқта, вергул, савол белгиси), рақамлар ва бўш жойлар ўз ҳолича сақланиб қолади. Фақат ҳарфлар алмашади.",
      examples: ["Салом, дунё! → Salom, dunyo!"],
    },
  ],
  "uz-lat": [
    {
      title: "Apostrof (') ishlatish",
      text: "O'zbek lotin alifbosida apostrof ikkita asosiy vazifani bajaradi: O' va G' harflarining bir qismi sifatida va unlidan keyin qattiq talaffuz uchun.",
      examples: ["O'zbek", "Ma'no", "Sirg'almoq", "G'alaba"],
    },
    {
      title: "Sh, Ch, Ng — ikkita harf bilan yoziladi",
      text: "Kiril alifbosidagi bitta harf Sh, Ch va Ng lotin yozuvida ikkita harf bilan ifodalanadi: Sh, Ch, Ng. Bu harflarni yozishda katta-kichik jihat to'g'ri saqlanishi kerak (misol: SHAHAR emas, Shahar).",
      examples: ["Shahar", "Choy", "Singil"],
    },
    {
      title: "E harfining ikki talaffuzi",
      text: "Kiril E harfi so'z boshida va unlidan keyin 'Ye' deb o'giriladi, undoshdan keyin esa faqat 'E' bo'ladi. Bu o'zbek tilidagi eng ko'p xato qilinadigan qoidalardan biri.",
      examples: ["Yer", "Yemak", "Men", "Kel"],
    },
    {
      title: "Yo, Yu, Ya — doimo ikkita harf",
      text: "Yo, Yu, Ya harflari har doim Yo, Yu, Ya shaklida yoziladi (qaerda kelishidan qat'iy nazar). So'z o'rtasida ham birlashmaydi.",
      examples: ["Yosh", "Yulduz", "Yarim", "Daryo"],
    },
    {
      title: "X va H — ikkita har xil tovush",
      text: "Kiril X harfi lotinda X bilan, H esa H bilan yoziladi. Bu ikki harfni adashtirish — eng keng tarqalgan xato. Talaffuzda ham farq bor: X — qattiq, H — yumshoq.",
      examples: ["Xayr", "Havo", "Xato", "Halol"],
    },
    {
      title: "Ts harfining o'girilishi",
      text: "Kiril Ts harfi so'z boshida va unlidan keyin 'S' deb, undoshdan keyin esa 'Ts' deb yoziladi. Bu asosan rus tilidan kirgan so'zlarda uchraydi.",
      examples: ["Sement", "Sirk", "Konsert"],
    },
    {
      title: "Ь yumshoqlik belgisi tushib qoladi",
      text: "Kirildagi yumshoqlik belgisi (Ь) lotinda hech qanday belgi bilan ifodalanmaydi — oddiygina tushib qoladi. So'zning qolgan qismi yozilaveradi.",
      examples: ["Konkiy", "Albom"],
    },
    {
      title: "Bosh harflar va tinish belgilari",
      text: "Konvertatsiya jarayonida bosh harflar, tinish belgilari (nuqta, vergul, savol belgisi), raqamlar va bo'sh joylar o'z holicha saqlanib qoladi. Faqat harflar almashadi.",
      examples: ["Salom, dunyo!"],
    },
  ],
  "ru": [
    {
      title: "Использование апострофа (')",
      text: "В узбекской латинице апостроф выполняет две основные функции: является частью букв O' и G', а также используется после гласных для твердого произношения (разделительный знак).",
      examples: ["O'zbek", "Ma'no", "Sirg'almoq", "G'alaba"],
    },
    {
      title: "Буквосочетания Sh, Ch, Ng",
      text: "Буквы кириллицы Ш, Ч и сочетание Нг в латинице записываются двумя буквами: Sh, Ch, Ng. При этом важно соблюдать регистр букв (например: Shahar, а не SHAHAR).",
      examples: ["Shahar (Ш)", "Choy (Ч)", "Singil (Нг)"],
    },
    {
      title: "Два варианта произношения буквы Е",
      text: "Кириллическая буква Е в начале слова и после гласных переводится как 'Ye', а после согласных — как 'E'. Это одно из самых частых правил узбекской орфографии.",
      examples: ["Yer (земля)", "Yemak (есть)", "Men (я)", "Kel (приходи)"],
    },
    {
      title: "Буквы Ё, Ю, Я — всегда две буквы",
      text: "Кириллические буквы Ё, Ю, Я всегда записываются в латинице как Yo, Yu, Ya (независимо от их позиции в слове).",
      examples: ["Yosh (возраст)", "Yulduz (звезда)", "Yarim (половина)", "Daryo (река)"],
    },
    {
      title: "Буквы X и H — два разных звука",
      text: "Кириллическая буква Х пишется на латинице как X (твердый звук), а буква Ҳ — как H (мягкий придыхательный). Их смешение является самой частой ошибкой.",
      examples: ["Xayr (пока)", "Havo (воздух)", "Xato (ошибка)", "Halol (халяль)"],
    },
    {
      title: "Перевод буквы Ц",
      text: "Буква Ц в начале слова и после гласных пишется как 'S', а после согласных — как 'Ts'. Встречается в заимствованиях.",
      examples: ["Sement (цемент)", "Sirk (цирк)", "Konsert (концерт)"],
    },
    {
      title: "Мягкий знак (Ь) опускается",
      text: "Мягкий знак (Ь) из кириллицы никак не отображается на латинице — он просто опускается при переводе. Остальная часть слова пишется без изменений.",
      examples: ["Konkiy (коньки)", "Albom (альбом)"],
    },
    {
      title: "Заглавные буквы и пунктуация",
      text: "В процессе конвертации заглавные буквы, знаки препинания (точки, запятые, знаки вопроса), цифры и пробелы полностью сохраняются на своих местах.",
      examples: ["Salom, dunyo! (Привет, мир!)"],
    },
  ],
  "en": [
    {
      title: "Using the Apostrophe (')",
      text: "In the Uzbek Latin alphabet, the apostrophe serves two main purposes: it is an organic part of the letters O' and G', and it acts as a hard pronunciation sign after vowels.",
      examples: ["O'zbek", "Ma'no", "Sirg'almoq", "G'alaba"],
    },
    {
      title: "Digraphs Sh, Ch, Ng",
      text: "Cyrillic single letters Sh (Ш) and Ch (Ч), as well as the sound Ng (Нг), are written using two characters: Sh, Ch, Ng. Letter cases must be maintained properly (e.g., Shahar, not SHAHAR).",
      examples: ["Shahar (city)", "Choy (tea)", "Singil (sister)"],
    },
    {
      title: "Two pronunciations of the letter E",
      text: "Cyrillic E at the beginning of a word and after vowels is converted as 'Ye', while after consonants it is written as 'E'. This is one of the most frequently misspelled rules.",
      examples: ["Yer (earth)", "Yemak (to eat)", "Men (I)", "Kel (come)"],
    },
    {
      title: "Yo, Yu, Ya — always two letters",
      text: "Cyrillic letters Yo (Ё), Yu (Ю), and Ya (Я) are always written as Yo, Yu, Ya regardless of their position in the word.",
      examples: ["Yosh (age)", "Yulduz (star)", "Yarim (half)", "Daryo (river)"],
    },
    {
      title: "Letters X and H — two distinct sounds",
      text: "Cyrillic X is written in Latin as X (velar fricative), whereas Ҳ is written as H (glottal fricative). Confusing these two is the most common orthographic error.",
      examples: ["Xayr (bye)", "Havo (weather)", "Xato (mistake)", "Halol (halal)"],
    },
    {
      title: "Conversion of the letter Ts (Ц)",
      text: "Cyrillic Ts (Ц) is written as 'S' at the beginning of words and after vowels, and as 'Ts' after consonants. Found mostly in loanwords.",
      examples: ["Sement (cement)", "Sirk (circus)", "Konsert (concert)"],
    },
    {
      title: "Soft sign (Ь) is omitted",
      text: "The soft sign (Ь) in Cyrillic has no representation in the Latin alphabet — it is simply dropped during transliteration. The rest of the word remains unchanged.",
      examples: ["Konkiy (skates)", "Albom (album)"],
    },
    {
      title: "Capitalization and Punctuation",
      text: "Capital letters, punctuation marks (periods, commas, question marks), digits, and spaces remain unchanged during conversion. Only alphabet characters are swapped.",
      examples: ["Salom, dunyo! (Hello, world!)"],
    },
  ],
};
