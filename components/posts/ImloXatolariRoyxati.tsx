import Link from "next/link";
import { cyr, lat, table } from "./parts";

export function ImloXatolariRoyxati() {
  return (
    <>
      <p>
        Эълон ёздингиз, остига биринчи изоҳ: «{lat("Xujjat")} эмас,{" "}
        {lat("hujjat")}». Бундай хатолар кўп, лекин такрорланадиганлари саноқли.
      </p>
      <p>
        Қуйида лотинда энг кўп учрайдиган 20 таси. Юборишдан олдин бир қараб
        чиқсангиз бўлади.
      </p>

      <h2>{lat("X")} ва {lat("H")}</h2>
      {table(
        ["Кирилда", "Хато", "Тўғри"],
        [
          [cyr("ҳужжат"), lat("xujjat"), lat("hujjat")],
          [cyr("ҳаво"), lat("xavo"), lat("havo")],
          [cyr("раҳмат"), lat("raxmat"), lat("rahmat")],
          [cyr("ҳозир"), lat("xozir"), lat("hozir")],
          [cyr("хато"), lat("hato"), lat("xato")],
          [cyr("хона"), lat("hona"), lat("xona")],
          [cyr("хайр"), lat("hayr"), lat("xayr")],
        ],
      )}

      <h2>Апостроф ва тутуқ белгиси</h2>
      {table(
        ["Кирилда", "Хато", "Тўғри"],
        [
          [cyr("маъно"), lat("mano"), lat("maʼno")],
          [cyr("таълим"), lat("talim"), lat("taʼlim")],
          [cyr("санъат"), lat("saʼnat"), lat("sanʼat")],
          [cyr("ўқиш"), lat("oqish"), lat("oʻqish")],
          [cyr("мўъжиза"), lat("moʻʼjiza"), lat("moʻjiza")],
          [cyr("Исҳоқ"), lat("Ishoq"), lat("Isʼhoq")],
        ],
      )}

      <h2>{cyr("Е, Ц, Ь")} ва ўзлашма сўзлар</h2>
      {table(
        ["Кирилда", "Хато", "Тўғри"],
        [
          [cyr("ер"), lat("er"), lat("yer")],
          [cyr("оила"), lat("oyila"), lat("oila")],
          [cyr("цех"), lat("tsex"), lat("sex")],
          [cyr("концерт"), lat("kontsert"), lat("konsert")],
          [cyr("милиция"), lat("milisiya"), lat("militsiya")],
          [cyr("сентябрь"), lat("sentyabr"), lat("sentabr")],
          [cyr("альбом"), lat("alʼbom"), lat("albom")],
        ],
      )}

      <h2>Нега айнан шулар?</h2>
      <p>
        <strong>{lat("X")} ва {lat("H")}</strong> шеваларда бир-бирига яқин
        айтилади, устига русча клавиатурада {cyr("ҳ")} йўқ.{" "}
        <Link href="/blog/x-va-h-farqi">Фарқи ва сўзлар рўйхати</Link>.
      </p>
      <p>
        <strong>Тутуқ белгиси</strong> тушиб қолса, баъзан бошқа сўз чиқади:{" "}
        {lat("sheʼr")} назм, {lat("sher")} эса арслон.{" "}
        <Link href="/blog/tutuq-belgisi-bor-sozlar">
          Тутуқ белгиси бор сўзлар
        </Link>
        .
      </p>
      <p>
        <strong>Ўзлашма сўзлар</strong> русча ёзилишига қараб ўгирилади. Лотинда
        эса {cyr("ц")} унлидан кейингина {lat("ts")} бўлади.
      </p>

      <h2>Имло текширгич топмайдиган хатолар</h2>
      <p>
        {lat("Shox")} ва {lat("shoh")}, {lat("ot")} ва {lat("oʻt")},{" "}
        {lat("sher")} ва {lat("sheʼr")}: иккаласи ҳам мавжуд сўз. Дастур индамайди,
        гапнинг маъносига ўзингиз қарайсиз.
      </p>

      <h2>Тез текшириш тартиби</h2>
      <ol>
        <li>
          Матнни <Link href="/matn-tekshirish">матн текшируви</Link> саҳифасига қўйинг.
          Аралаш кирил-лотин ҳарф ва нотўғри апострофни топади.
        </li>
        <li>
          {lat("x")} ва {lat("h")} бор сўзларни кўз билан ўтказинг. Буни
          автомат тўлиқ тополмайди.
        </li>
        <li>Исм ва ташкилот номларини ҳужжатдан текширинг.</li>
      </ol>
      <p>
        Матн кирилда тўғри ёзилган бўлса,{" "}
        <Link href="/kirildan-lotinga">конвертор</Link> бу хатоларнинг кўпини
        қилмайди. Исмлар ва чет эл номларини эса ўзингиз текширинг.
      </p>
    </>
  );
}
