import Link from "next/link";

// Cyrillic → Latin (1995 standard) letter pairs for the alphabet table.
const ALPHABET: Array<[string, string, string?]> = [
  ["А а", "A a"],
  ["Б б", "B b"],
  ["В в", "V v"],
  ["Г г", "G g"],
  ["Д д", "D d"],
  ["Е е", "E e / Ye ye", "сўз бошида ва унлидан кейин — Ye"],
  ["Ё ё", "Yo yo"],
  ["Ж ж", "J j"],
  ["З з", "Z z"],
  ["И и", "I i"],
  ["Й й", "Y y"],
  ["К к", "K k"],
  ["Л л", "L l"],
  ["М м", "M m"],
  ["Н н", "N n"],
  ["О о", "O o"],
  ["П п", "P p"],
  ["Р р", "R r"],
  ["С с", "S s"],
  ["Т т", "T t"],
  ["У у", "U u"],
  ["Ф ф", "F f"],
  ["Х х", "X x"],
  ["Ц ц", "S s / Ts ts", "унлидан кейин — Ts"],
  ["Ч ч", "Ch ch"],
  ["Ш ш", "Sh sh"],
  ["Ъ ъ", "ʼ", "тутуқ белгиси"],
  ["Ь ь", "—", "ёзилмайди"],
  ["Э э", "E e"],
  ["Ю ю", "Yu yu"],
  ["Я я", "Ya ya"],
  ["Ў ў", "Oʻ oʻ"],
  ["Қ қ", "Q q"],
  ["Ғ ғ", "Gʻ gʻ"],
  ["Ҳ ҳ", "H h"],
];

const cell = "p-2 sm:p-3 border border-gray-200 dark:border-gray-800";

export function UzbekAlifbosiQoidalari() {
  return (
    <>
      <p>
        1993 йилда Ўзбекистон расмий равишда лотин ёзувига ўтди ва 2019 йилда
        айрим ҳарфлар янгиланди. Шунга қарамасдан, ҳозир ҳам кўпчилик лотин
        ёзувининг тўғри қоидаларини билмайди. Ушбу мақолада энг асосий
        қоидаларни кўриб чиқамиз.
      </p>

      <h2>Ўзбек лотин алифбоси — 29 ҳариф</h2>
      <p>
        Ҳозирги расмий ўзбек лотин алифбоси 29 ҳарифдан иборат. Уларнинг
        аксарияти инглиз алифбосига ўхшайди, аммо бир нечтаси ўзига хос:
      </p>
      <ul>
        <li>
          <strong>Oʻ (oʻ)</strong> — «ў» ҳарфи учун, тескари апостроф билан
          ёзилади
        </li>
        <li>
          <strong>Gʻ (gʻ)</strong> — «ғ» ҳарфи учун, тескари апостроф билан
          ёзилади
        </li>
        <li>
          <strong>Sh (sh)</strong> — «ш» ҳарфи учун, икки ҳариф
        </li>
        <li>
          <strong>Ch (ch)</strong> — «ч» ҳарфи учун, икки ҳариф
        </li>
        <li>
          <strong>Ng (ng)</strong> — «нг» товуши учун
        </li>
        <li>
          <strong>X (x)</strong> — «х» ҳарфи учун (inglizcha H эмас)
        </li>
        <li>
          <strong>H (h)</strong> — «ҳ» ҳарфи учун (inglizcha H)
        </li>
      </ul>

      <h2>Ўзбек кирил ва лотин алифбоси жадвали</h2>
      <p>
        Қуйидаги жадвалда ҳар бир кирил ҳарфининг лотин ёзувидаги (1995 йилги
        стандарт) мослиги келтирилган:
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse border border-gray-200 dark:border-gray-800">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800 text-left">
              <th className={cell}>Кирил</th>
              <th className={cell}>Лотин</th>
              <th className={cell}>Изоҳ</th>
            </tr>
          </thead>
          <tbody>
            {ALPHABET.map(([cyr, lat, note]) => (
              <tr key={cyr}>
                <td className={`${cell} font-bold`} lang="uz-Cyrl">
                  {cyr}
                </td>
                <td className={`${cell} font-bold`}>{lat}</td>
                <td className={cell}>{note ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Энг кўп адашиладиган ҳарфлар</h2>

      <h3>1. X ва H фарқи</h3>
      <p>
        Бу энг кўп хато қилинадиган жой. Кирилдаги «Х» лотинда{" "}
        <strong>X</strong> билан, «Ҳ» эса <strong>H</strong> билан ёзилади:
      </p>
      <ul>
        <li>Хайр → <strong>X</strong>ayr (X билан)</li>
        <li>Ҳаво → <strong>H</strong>avo (H билан)</li>
        <li>Бахт → Ba<strong>x</strong>t</li>
        <li>Маҳалла → Ma<strong>h</strong>alla</li>
      </ul>
      <p>
        Батафсил:{" "}
        <Link href="/blog/x-va-h-farqi">Х ва Ҳ ҳарфларининг фарқи</Link>.
      </p>

      <h3>2. Apostrof (ʼ) ишлатиш</h3>
      <p>
        Апостроф икки ҳолда ишлатилади: Oʻ ва Gʻ ҳарфларида ва айрим сўзларда
        маъно фарқлаш учун:
      </p>
      <ul>
        <li>Oʻzbek, Gʻarb — ҳарф таркибида</li>
        <li>Maʼno, jaʼm — маъно фарқлайдиган жойда</li>
      </ul>
      <p>
        Батафсил:{" "}
        <Link href="/blog/apostrof-qachon-ishlatiladi">
          Апостроф қачон ишлатилади
        </Link>
        .
      </p>

      <h3>3. Ye ва E фарқи</h3>
      <p>
        Сўз бошида ва товул ундошидан кейин кирил «Е» лотинда{" "}
        <strong>Ye</strong> билан ёзилади:
      </p>
      <ul>
        <li>Ер → <strong>Ye</strong>r</li>
        <li>Ейди → <strong>Ye</strong>ydi</li>
        <li>Лекин → L<strong>e</strong>kin (ундошдан кейин — E)</li>
      </ul>

      <h3>4. Ts ва Ch</h3>
      <ul>
        <li>
          Кирил «Ц» → унлидан кейин <strong>Ts</strong>, бошқа ҳолларда{" "}
          <strong>S</strong> (Милиция → Militsiya, Цирк → Sirk)
        </li>
        <li>Кирил «Ч» → лотин <strong>Ch</strong> (Choy → Choy)</li>
      </ul>

      <h2>Матнни автоматик ўгириш</h2>
      <p>
        Бу қоидаларни ёдлаш шарт эмас —{" "}
        <Link href="/">Kirillotin.uz</Link> ҳаммасини автоматик ва тўғри
        бажаради. Матнни юборинг, натижани бир сонияда олинг.
      </p>
    </>
  );
}
