# Kirillotin.uz: tarqatish rejasi va qoʻlda qilinadigan ishlar

Bu fayl — qoralama. Hech narsa eʼlon qilinmagan va hech kimga yuborilmagan.
Matnlarni oʻzingizga moslab, oʻzingiz joylaysiz.

---

## 1. Deploydan keyin qoʻlda qilinadigan ishlar

Kod oʻzgarishlari buni avtomatik qilmaydi — hisoblaringizga kirib oʻzingiz bosasiz.

### Yandex Webmaster
1. Deploy tugagach, webmaster.yandex.ru → saytni qoʻshish → «Meta-teg» usulini tanlang → **Tekshirish**.
   Teg sahifada bor: `<meta name="yandex-verification" content="e208caae4409ea30">`.
2. «Indeksatsiya → Sitemap fayllari» boʻlimiga `https://www.kirillotin.uz/sitemap.xml` ni qoʻshing.
3. «Sayt sozlamalari → Region» — Oʻzbekiston.

### Google Search Console
1. **Sitemap**ni qayta yuboring (yangi 10 ta sahifa qoʻshildi).
2. «Sahifalar» hisobotida **«Dublikat, kanonik tanlanmagan»** (3 ta blog sahifasi) va
   **«Google boshqa kanonik tanladi»** bandlarida **«Tuzatishni tasdiqlash» (Validate fix)** ni bosing.
   Hozirgi kanonik teglar toʻgʻri (`www`), bular eski skanerlashdan qolgan.
3. URL tekshirish orqali indeksatsiya soʻrang (kuniga bir nechtadan):
   `/uz-cyrl`, `/kirildan-lotinga`, `/lotindan-kirilga`, `/lotin-alifbosi`, `/yangi-lotin-alifbosi`,
   `/word-kiril-lotin`, `/ism-familiya-lotincha`, `/ozbek-klaviaturasi`, `/matn-tekshirish`, `/vositalar`.
4. 2–3 haftadan keyin «Natijalar»da shu soʻrovlarni kuzating:
   «кирилдан лотинга», «кирил лотин», «лотин алифбоси», «lotindan kirilga».
   Hozir ular koʻp koʻrsatiladi, lekin deyarli bosilmaydi — yangi sahifalar aynan shular uchun.

### Bing Webmaster Tools
- Saytda `msvalidate` tegi bor. bing.com/webmasters → «Import from Google Search Console» eng tez yoʻl.
  Bing ChatGPT qidiruvini ham taʼminlaydi, GA'da allaqachon 9% trafik AI yordamchilardan kelyapti.

### Google Analytics 4
1. «Admin → Events» boʻlimida quyidagilarni **Key event** deb belgilang (birinchi marta kelgandan keyin roʻyxatda chiqadi):
   `copy_result`, `download_result`, `share_telegram`, `file_upload`, `tool_copy`.
2. Layoutda ham GA4 (`G-H86QF6QEG5`), ham GTM (`GTM-KX688NKW`) yuklanadi.
   GTM ichida ham GA4 tegi boʻlsa, sahifa koʻrishlari ikki marta sanaladi.
   Tekshirish: GA4 → Realtime, saytni bitta tabda oching — 1 ta `page_view` chiqishi kerak.
   Ikkita chiqsa, GTM ichidagi GA4 tegini oʻchiring yoki layoutdagi gtag'ni olib tashlang.

### Apex domen
- GSC'da `kirillotin.uz` va `www.kirillotin.uz` ikkalasi ham indekslangan. Redirect ishlayapti,
  vaqt oʻtib Google ularni birlashtiradi. Tezlashtirish uchun `Domain property`da hech narsa qilish shart emas.

---

## 2. Chrome kengaytmasi

Kod `extension/` papkasida. Yigʻish:

```
node extension/build.mjs
```

- Sinash: `chrome://extensions` → «Developer mode» → «Load unpacked» → `extension/dist` papkasi.
- Chrome Web Store'ga chiqarish: chrome.google.com/webstore/devconsole → bir martalik $5 roʻyxatdan oʻtish toʻlovi →
  `extension/kirillotin-extension.zip` ni yuklang.
- Store uchun kerak boʻladi: 1280×800 skrinshot (1–5 ta), 440×280 kichik rasm, maxfiylik siyosati havolasi.
  Maxfiylik boʻyicha javob oddiy: kengaytma hech qanday maʼlumot yigʻmaydi va tarmoqqa soʻrov yubormaydi.
- Store tavsifi (qoralama):

  > Belgilangan oʻzbekcha matnni sichqonchaning oʻng tugmasi bilan kirildan lotinga, lotindan kirilga yoki yangi lotin alifbosiga oʻgiradi.
  > Matn maydonida (Gmail, Telegram Web, Google Docs izohlari) natija oʻsha joyga yoziladi. Oddiy sahifada natija nusxalash tugmasi bilan chiqadi.
  > Oʻgirish brauzeringizda bajariladi: matn hech qayerga yuborilmaydi.
  > Word fayllar uchun — kirillotin.uz.

---

## 3. Backlink va hamkorlik uchun xatlar

Qoida: hech qayerga «link qoʻying» deb yozmang. Foydali narsani taklif qiling, link oʻzi keladi.

### 3.1. GitHub roʻyxatlari (awesome-uzbek va shunga oʻxshash)

GitHub'da «awesome uzbek» yoki «uzbek nlp» deb qidiring. Pull request matni:

> **Add Kirillotin.uz — Uzbek Cyrillic ↔ Latin converter**
>
> Free web tool for Uzbek transliteration: Cyrillic ↔ Latin ↔ the 2021 Latin draft, including `.docx` files with formatting preserved.
> Runs fully in the browser (no upload). Handles context rules: Е → Ye/E, Ц → S/Ts, Ъ → ʼ, and normalises Oʻ/Gʻ apostrophes.
> https://www.kirillotin.uz

### 3.2. Oʻzbek IT bloglari va Telegram kanallari adminlariga

> Assalomu alaykum. Men kirillotin.uz saytini yozganman — kiril-lotin konvertor, Word fayllarni ham formatini buzmay oʻgiradi.
> Yaqinda yana bir nechta bepul vosita qoʻshdim: ism-familiyani lotincha yozish, oʻzbek klaviaturasi va matndagi aralash kirill/lotin harflarini topuvchi.
> Kanalingiz auditoriyasiga foydali boʻlsa, bir eslatib oʻtsangiz xursand boʻlardim. Reklama emas, sayt toʻliq bepul.
> Savol yoki taklif boʻlsa, shu yerda javob beraman.

### 3.3. Universitet va maktablar (ishlar boshqarmasi, kafedra, oʻquv boʻlimi)

Hujjatlar bilan koʻp ishlaydigan joylar uchun:

> Assalomu alaykum. Kirillotin.uz — kirill yozuvidagi Word hujjatlarni lotinga (va aksincha) oʻgiradigan bepul sayt.
> Jadval, sarlavha, qalin va kursiv matn saqlanadi, fayl serverga yuklanmaydi — hammasi kompyuterning oʻzida bajariladi.
> Eski buyruq va nizomlarni lotinga oʻtkazishda vaqtni tejashi mumkin: https://www.kirillotin.uz/word-kiril-lotin

### 3.4. Boshqa joylar
- **Wikipedia** — tashqi havola qoʻshmang (spam deb oʻchiriladi). Faqat oʻzbek tili maqolasining munozara sahifasida, kerak boʻlsa.
- **Forumlar va savol-javob** (Telegram guruhlari, Reddit r/uzbekistan): kimdir «kirildan lotinga qanday oʻgiraman» deb soʻraganda javob bering, havolani javob oxirida bering.
- **Product Hunt / Habr Q&A** — ingliz va rus versiyalari tayyor (`/en`, `/ru`).

---

## 4. Telegram kanal uchun postlar (qoralama)

Eski lotin yozuvida. Har birini oʻzingizga moslang: soʻzlaringizni qoʻshing, keraksizini olib tashlang.
Faqat saytda haqiqatan bor narsalar yozilgan — tajriba va raqamlarni oʻzingiz qoʻshasiz.

### Post 1 — Search Console'dan kuzatuv
```
Search Console'ni ochib, bir narsani ko'rdim.

Kirillotin.uz'ni ko'pchilik kirillcha qidirar ekan: "кирилдан лотинга", "кирил лотин".
Lekin saytning bosh sahifasi lotinda edi, shuning uchun bu qidiruvlardan deyarli hech kim kirmagan.

Kirill tilidagi alohida sahifa qildim: kirillotin.uz/uz-cyrl

Balki bu kichik narsadir, bir oydan keyin natijasini yozaman.

@shohruzisroilov
```

### Post 2 — Ism-familiya
```
Ism-familiyani lotincha yozish uchun kichik vosita qo'shdim.

Ўринбоева Гулшан → O'rinboyeva Gulshan.
Bir yo'la katta harfdagi va belgisiz varianti ham chiqadi (email, login uchun).

kirillotin.uz/ism-familiya-lotincha

Pasportdagi yozilish boshqacha bo'lishi mumkin, uni hujjat bergan idora belgilaydi.

@shohruzisroilov
```

### Post 3 — Aralash harflar
```
"Тoшкент" so'zida bitta harf lotincha. Qaysi biri?

Ko'zga bir xil, lekin qidiruv bu so'zni topmaydi, Word esa xato deb belgilaydi.
Klaviaturani almashtirishni unutganda shunaqa bo'ladi.

Matnni qo'ysangiz, shunday harflarni topib beradigan sahifa qildim:
kirillotin.uz/matn-tekshirish

O' va G' dagi noto'g'ri apostroflarni ham to'g'rilaydi.

@shohruzisroilov
```

### Post 4 — Klaviatura
```
Telefonda Ў, Қ, Ғ, Ҳ yo'q bo'lsa, ko'pchilik У, К, Г, Х bilan yozib qo'yadi.

Bir-ikki so'z uchun klaviatura sozlab o'tirish shart emas: kirillotin.uz/ozbek-klaviaturasi
Bosasiz, nusxalaysiz.

Lotin varianti ham bor: O', G' va tutuq belgisi tayyor tugmada.

@shohruzisroilov
```

### Post 5 — Alifbo jadvali
```
Lotin alifbosi jadvalini bitta sahifaga yig'dim.

Har bir kirill harfi, uning lotinchasi va 2021 yilgi yangi lotin loyihasidagi ko'rinishi.
Е, Ц, Ъ kabi qiyin harflar uchun izoh ham bor.

kirillotin.uz/lotin-alifbosi

Farzandingizga yoki o'zingizga eslatma sifatida saqlab qo'ying.

@shohruzisroilov
```

### Post 6 — Chrome kengaytmasi (Store'ga chiqqandan keyin)
```
Kirillotin uchun Chrome kengaytmasi qildim.

Istalgan saytda matnni belgilaysiz, o'ng tugma → "Kirildan lotinga".
Gmail yoki Telegram Web'da yozayotgan bo'lsangiz, natija o'sha joyga yoziladi.

Matn hech qayerga yuborilmaydi, hammasi brauzerning o'zida.

[Store havolasi]

@shohruzisroilov
```

### Post 7 — Savol bilan
```
Kirillotin'ga yana nima qo'shsam foydali bo'ladi?

Hozir bor: matn va Word fayl, ism-familiya, klaviatura, alifbo jadvali, matn tekshiruvi.
Izohda yozing, eng ko'p so'ralganini qilaman.

@shohruzisroilov
```

---

## 5. Keyinroq: Telegram bot

Server boʻlganda qilinadi. Bot uchun konvertor tayyor: `lib/converter.ts` va `lib/utils.ts` dagi docx funksiyalari
Node.js'da ham ishlaydi, alohida yozish shart emas.
