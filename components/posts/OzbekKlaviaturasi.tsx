import Link from "next/link";

export function OzbekKlaviaturasi() {
  return (
    <>
      <p>
        Ўзбек лотин ёзувида ёзишда энг кўп учрайдиган муаммо —{" "}
        <strong>Oʻ</strong> ва <strong>Gʻ</strong> ҳарфларини ҳамда тутуқ
        белгиси (<strong>&apos;</strong>) ни тўғри теришдир. Кўпчилик қўштирноқ,
        teskari тире ёки <code>`</code> белгисини ишлатиб, матннинг имлосини
        бузиб қўяди.
      </p>

      <h2>Oʻ, Gʻ ва тутуқ белгисининг фарқи нимада?</h2>
      <p>
        Амалдаги ўзбек лотин имлосида икки хил белги ажратилади (батафсил:{" "}
        <Link href="/blog/apostrof-qachon-ishlatiladi">Апостроф қоидаси</Link>):
      </p>
      <ul>
        <li>
          <strong>Окина белгиси (ʻ, U+02BB):</strong> <code>Oʻ</code> ва{" "}
          <code>Gʻ</code> ҳарфларининг ажралмас қисми (масалан,{" "}
          <code>Oʻzbekiston</code>, <code>Gʻoya</code>).
        </li>
        <li>
          <strong>Тутуқ белгиси (ʼ, U+02BC ёки &apos;):</strong> Бўғин чегарасини
          ажратади (масалан, <code>Ma&apos;no</code>, <code>Ra&apos;no</code>).
        </li>
      </ul>

      <h2>Windows ва macOS компьютерларида териш усули</h2>
      <ul>
        <li>
          <strong>Windows 10 / 11:</strong> Созламалар → Time &amp; Language →
          Add language орқали <strong>Uzbek (Latin)</strong> клавиатурасини
          қўшинг. Шунда <code>Oʻ</code>, <code>Gʻ</code> ва <code>ʼ</code>{" "}
          белгилари бир тугма билан терилади.
        </li>
        <li>
          <strong>macOS:</strong> Keyboard → Input Sources орқали ўзбек
          клавиатурасини қўшинг ёки Alt/Option бирикмаларидан фойдаланинг.
        </li>
      </ul>

      <h2>Android ва iPhone телефонларида тўғри ёзиш</h2>
      <p>
        Мобил қурилмаларда <strong>Gboard</strong> ёки iOS расмий ўзбек лотин
        клавиатурасини ёқиш кифоя. <code>O</code> ёки <code>G</code> ҳарфини
        босиб турсангиз, <code>Oʻ</code> ва <code>Gʻ</code> вариантлари дарҳол
        чиқади.
      </p>

      <h2>Нотўғри белгиларни автоматик тўғрилаш усули</h2>
      <p>
        Агар қўлингизда аллақачон <code>o`</code>, <code>g`</code> каби
        нотўғри белгилар билан ёзилган катта матн ёки Word ҳужжати бўлса, уни{" "}
        <Link href="/">Kirillotin.uz</Link> конверторига ташлаб кириллга ва
        қайта расмий лотинга ўгирсангиз, барча белгилар ягона стандартга
        келади. Шунингдек,{" "}
        <Link href="/blog/yangi-lotin-alifbosi-islohoti">янги лотин ислоҳоти</Link>{" "}
        (Ö, Ğ, Ş, Ç) билан ҳам танишиб чиқинг.
      </p>
    </>
  );
}
