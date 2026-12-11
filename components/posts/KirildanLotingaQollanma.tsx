import Link from "next/link";

export function KirildanLotingaQollanma() {
  return (
    <>
      <p>
        Ўзбекистонда кундалик иш, ўқиш ва ҳужжат айланишида{" "}
        <strong>кирилдан лотинга</strong> ҳамда{" "}
        <strong>лотиндан кириллга</strong> тўғри ўгириш энг кўп талаб
        қилинадиган вазифалардан биридир. Ушбу қўлланмада автоматик
        транслитерация пайтида эътибор бериладиган асосий қоидалар ва{" "}
        <Link href="/">Kirillotin.uz</Link> орқали хатосиз ўгириш усулини
        кўриб чиқамиз.
      </p>

      <h2>Кирилдан лотинга ўгиришнинг энг тез усули</h2>
      <p>
        Матнни қўлда қайта ёзиш ўрнига{" "}
        <Link href="/">онлайн кирил-лотин конвертор</Link> орқали барча
        амалларни 3 сонияда бажариш мумкин:
      </p>
      <ol>
        <li>Матнни киритиш майдонига қўйинг ёки <code>.docx</code> / <code>.txt</code> файлни юкланг.</li>
        <li>Тизим матн ёзувини (Кирилл, Эски лотин 1995 ёки Янги лотин 2021) автоматик аниқлайди.</li>
        <li>Тайёр натижани бир босиш билан нусхаланг ёки форматлаши сақланган ҳолда юклаб олинг.</li>
      </ol>

      <h2>Ўгиришда энг муҳим 7 та ҳарф қоидаси</h2>
      <p>
        Оддий ҳарф алмаштирувчи дастурлар кўпинча позицион қоидаларда
        адашади. Қуйидаги жадвалда тўғри транслитерация намуналари берилган:
      </p>
      <table>
        <thead>
          <tr>
            <th>Кирилл</th>
            <th>Лотин (1995)</th>
            <th>Мисол</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span lang="uz-Cyrl">Е</span> (сўз боши / унлидан кейин)</td>
            <td>Ye</td>
            <td>Ер → Yer, Тошкент → Toshkent</td>
          </tr>
          <tr>
            <td><span lang="uz-Cyrl">Ц</span> (сўз боши / унлидан кейин)</td>
            <td>S / Ts</td>
            <td>Цех → Sex, Концерт → Konsert</td>
          </tr>
          <tr>
            <td><span lang="uz-Cyrl">Ў, Ғ</span></td>
            <td>Oʻ, Gʻ</td>
            <td>Ўзбекистон → Oʻzbekiston, Ғалаба → Gʻalaba</td>
          </tr>
          <tr>
            <td><span lang="uz-Cyrl">Х, Ҳ</span></td>
            <td>X, H</td>
            <td>Хайр → Xayr, Ҳаво → Havo</td>
          </tr>
          <tr>
            <td><span lang="uz-Cyrl">Ш, Ч, Нг</span></td>
            <td>Sh, Ch, Ng</td>
            <td>Шаҳар → Shahar, Чой → Choy</td>
          </tr>
          <tr>
            <td><span lang="uz-Cyrl">Ъ</span> (тутуқ белгиси)</td>
            <td>&apos;</td>
            <td>Маъно → Ma&apos;no, Аъло → A&apos;lo</td>
          </tr>
          <tr>
            <td>Ь (юмшатиш белгиси)</td>
            <td>тушириб қолдирилади</td>
            <td>Альбом → Albom</td>
          </tr>
        </tbody>
      </table>

      <h2>Лотиндан кириллга ўгиришда нимага эътибор керак?</h2>
      <p>
        Лотиндан кириллга қайта ўгиришда асосий қийинчилик —{" "}
        <Link href="/blog/apostrof-qachon-ishlatiladi">апостроф турлари</Link>{" "}
        (<code>&apos;</code>, <code>ʻ</code>, <code>’</code>) ва қўшҳарфларни
        (<code>sh</code>, <code>ch</code>, <code>yo</code>, <code>yu</code>,{" "}
        <code>ya</code>) тўғри ажратишдир. Масалан, <code>Asaka</code> ва{" "}
        <code>Isʼhoq</code> каби сўзларда <code>s+h</code> бирикмаси{" "}
        <code>ш</code> эмас, алоҳида товуш эканини билиш муҳим.
      </p>

      <h2>Кўпроқ ўрганиш учун фойдали мақолалар</h2>
      <ul>
        <li>
          <Link href="/blog/uzbek-alifbosi-qoidalari">Ўзбек лотин алифбосининг расмий қоидаси</Link>
        </li>
        <li>
          <Link href="/blog/lotin-kiril-imlo-xatolari-royxati">Энг кўп учрайдиган имло хатолари рўйхати</Link>
        </li>
        <li>
          <Link href="/blog/word-kiril-lotin-otkazish">Word (.docx) ҳужжатларини форматлашни бузмай ўгириш</Link>
        </li>
      </ul>
    </>
  );
}
