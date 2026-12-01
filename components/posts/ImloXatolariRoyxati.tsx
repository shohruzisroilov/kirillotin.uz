import Link from "next/link";

export function ImloXatolariRoyxati() {
  return (
    <>
      <p>
        Матнларни кирилдан лотинга ёки лотиндан кириллга ўгиришда фойдаланувчилар
        кўпинча бир хил сўзларда хатога йўл қўядилар. Қуйида расмий ҳужжатлар,
        веб-сайтлар ва мақолаларда энг кўп учрайдиган 20 та имло хатоси ва
        уларнинг тўғри шакли жамланган.
      </p>

      <h2>Энг кўп хато қилинадиган сўзлар жадвали</h2>
      <table>
        <thead>
          <tr>
            <th>Кирилл</th>
            <th>Нотўғри лотин</th>
            <th>Тўғри лотин</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Ҳаво</td><td>Xavo</td><td>Havo</td></tr>
          <tr><td>Хайр</td><td>Hayr</td><td>Xayr</td></tr>
          <tr><td>Ҳужжат</td><td>Xujjat</td><td>Hujjat</td></tr>
          <tr><td>Хато</td><td>Hato</td><td>Xato</td></tr>
          <tr><td>Маъно</td><td>Mano / Ma`no</td><td>Ma&apos;no</td></tr>
          <tr><td>Таълим</td><td>Talim</td><td>Ta&apos;lim</td></tr>
          <tr><td>Мўъжиза</td><td>Mojiza</td><td>Mo&apos;jiza</td></tr>
          <tr><td>Ер</td><td>Er</td><td>Yer</td></tr>
          <tr><td>Мен</td><td>Myen</td><td>Men</td></tr>
          <tr><td>Оила</td><td>Oyila</td><td>Oila</td></tr>
          <tr><td>Сентябрь</td><td>Sentyabr&apos;</td><td>Sentabr / Sentyabr</td></tr>
          <tr><td>Альбом</td><td>Al&apos;bom</td><td>Albom</td></tr>
          <tr><td>Цех</td><td>Tsex</td><td>Sex</td></tr>
          <tr><td>Концерт</td><td>Konsert / Koncert</td><td>Konsert</td></tr>
        </tbody>
      </table>

      <h2>Нима учун бу сўзларда хато кўп учрайди?</h2>
      <ul>
        <li>
          <strong>Х ва Ҳ товушлари:</strong>{" "}
          <Link href="/blog/x-va-h-farqi">Х ва Ҳ фарқи</Link>ни билмаслик
          оқибатида <code>xujjat</code> ёки <code>hato</code> каби хатолар
          чиқади.
        </li>
        <li>
          <strong>Тутуқ белгиси:</strong>{" "}
          <Link href="/blog/apostrof-qachon-ishlatiladi">Ъ белгиси</Link> лотинда
          тушиб қолса, сўз маъноси бутунлай ўзгаради (<code>She&apos;r</code> —{" "}
          <code>Sher</code>).
        </li>
        <li>
          <strong>Е ва Ц ҳарфлари:</strong> Сўз бошида ва ундошдан кейин
          позицияга қараб ўзгариши эътибордан четда қолади.
        </li>
      </ul>

      <h2>Тезкор текшириш ва хатосиз ўгириш усули</h2>
      <p>
        Ҳар бир сўзни қўлда текшириб чиқмаслик учун матн ёки{" "}
        <Link href="/blog/docx-faylni-konvertatsiya-qilish">.docx ҳужжатни</Link>{" "}
        <Link href="/">Kirillotin.uz</Link> орқали ўгиринг — алгоритм{" "}
        <Link href="/blog/uzbek-alifbosi-qoidalari">расмий имло қоидалари</Link>{" "}
        асосида барча позицион ҳолатларни автоматик тўғрилайди.
      </p>
    </>
  );
}
