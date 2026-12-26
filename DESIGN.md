# Dizayn

Saytga ko'pincha telefonda, Google'dan kirishadi. Ular orasida bolalar ham, keksalar ham bor. Shuning uchun konvertor eng yuqorida turadi, yozuvlar yirik, so'zlar sodda.

## Logo va ranglar

Logo [lib/logo.ts](lib/logo.ts) faylida vektor ko'rinishida. U ko'k fonda oq, oq fonda ko'k bo'ladi, boshqa rangga bo'yalmaydi. Qolgan qiymatlar [tailwind.config.ts](tailwind.config.ts) da.

| Vazifa | Yorug' | Tungi |
|---|---|---|
| Brend ko'k | `#0c49f2` | `#0c49f2`, o'zgarmaydi |
| Sahifa foni | `slate-50` | `slate-950` |
| Karta va maydonlar | oq | `slate-900` |
| Asosiy matn | `slate-900` | `slate-50` |

- Sahifa tepasi va pasti to'liq ko'k. Asosiy vosita shu ko'k qismning chetiga chiqib turadi.
- Sahifaning qolgan joyida ko'k rang asosiy tugma, tanlangan holat va havolalar uchun.
- Qizil faqat xatoni, yashil faqat muvaffaqiyatni bildiradi.

## Shrift

Shrift: **Inter**. Sarlavhalar 600–700, tugmalar 500 qalinlikda. Logodagi yozuv **Onest** 800 da qoladi. Boshqa shrift tanlansa, u Ў, Қ, Ғ, Ҳ, Oʻ, Gʻ va Ğ harflarini to'g'ri ko'rsatishi shart.

## Sahifa tuzilishi

- Hamma sahifa bitta kenglikda turadi (`max-w-[90rem]`): sarlavha, kontent va sahifa pastining chap-o'ng chetlari bir chiziqda.
- Tepa menyu va konvertor bundan mustasno, ular ekranning to'liq enini egallaydi. Konvertor kompyuterda bo'yi bo'yicha ham to'liq, maqolalar undan pastda boshlanadi.
- Bosh sahifada ikkita matn maydoni va o'ngda fayl bloki bor. Alifbo har maydonning ustidagi yorliqlardan tanlanadi.
- Fayl blokida bitta «Fayl yuklash» tugmasi turadi, blokning qolgan joyini bosish ham shu oynani ochadi.
- Pastda avval maqolalar, keyin savol-javoblar. Maqola kartasida rasm yo'q.
- Maqola kartasi hamma joyda bitta: mavzu, o'qish vaqti, sarlavha, qisqa izoh, muallif, sana va «O'qish» tugmasi. Maqolaning o'zida ham shu ma'lumotlar tepada turadi.
- «Maqolalar» sahifasida 6 tadan karta chiqadi, qolgani «Ko'proq ko'rish» tugmasi bilan shu ro'yxatga qo'shiladi.
- Vosita sahifasida izoh va savol-javoblar keng ekranda yonma-yon.
- Donat qilganlarning ismi saytda chiqmaydi. «Minnatdorchilik» sahifasida faqat karta turadi.
- Asosiy vosita burchagi 24px, havola kartalari 16px.
- Matn maydoni atrofiga harf namunalari, belgilar soni yoki boshqa vositalar ro'yxati qo'yilmaydi.

## Ulashish rasmi

Havola ulashilganda chiqadigan rasm [lib/og.tsx](lib/og.tsx) da chiziladi (1200×630).

- Fon brend ko'k, orqasida logodagi ikkita strelka yirik turadi. Chapda logo, qalin sarlavha va qisqa izoh, o'ngda qiya kartalar. Harflar chatdagi kichik rasmda ham o'qilishi kerak.
- Bosh rasmda bitta so'z uch alifboda ko'rsatiladi. Maqola rasmida mavzuga mos harflar yoki hujjat varag'i turadi, ular [maqola rasmi faylidagi](app/blog/[slug]/opengraph-image.tsx) ro'yxatlardan olinadi.
- Kartalar ostidagi soya faqat shu rasmlarda ishlatiladi.

## Manzillar

- Kichik lotin harflari va chiziqcha, qisqa va sahifa mazmuniga mos: `/blog/pdf-kirildan-lotinga`.
- To'liq manzil doim `https://www.kirillotin.uz` bilan, oxirida `/` yo'q.
- Chiqib bo'lgan manzil bekorga o'zgartirilmaydi. O'zgarsa, eskisi [next.config.ts](next.config.ts) dagi ro'yxatga qo'shiladi, [tests/urls.test.ts](tests/urls.test.ts) buni tekshiradi.

## Qoidalar

- Asosiy matn kamida 16px, tugmalar kamida 44px.
- Bosh harflar bilan yozilgan kichik yorliqlar, gradient va porlash effekti ishlatilmaydi.
- Animatsiya faqat foydalanuvchi harakatiga javob beradi va `prefers-reduced-motion` ga amal qiladi.
- Interfeys 320px kenglikda gorizontal aylantirishsiz ishlaydi.
- Kontrast, fokus va klaviatura WCAG 2.1 AA talabiga mos bo'ladi.
- Reklama qo'shilsa, faqat konvertordan pastdagi bo'limlar orasida turadi, balandligi oldindan ajratiladi va tugmaga o'xshamaydi.

## Matn

- Matnlar sayt muallifi nomidan, rasmiy va hurmatli ohangda yoziladi: «Sayt bo'yicha kamchilik yoki takliflaringiz bo'lsa, Telegram orqali murojaat qiling». O'quvchiga «siz» deyiladi, og'zaki so'zlar («tekin», «yasaganman», «birovniki») va «biz» ishlatilmaydi. Sun'iy gaplar ham yozilmaydi: «Quyida keltirganman», «e'tibor bering», «tahlil qiladi», «yuzaga keladi», muallifning o'zi haqidagi keraksiz ma'lumot va bir sahifada takrorlangan fikr.
- Bolaga ham, buviga ham tushunarli so'z tanlanadi: "server", "brauzer", "format" o'rniga nima bo'lishi aytiladi.
- Bitta amal hamma joyda bitta nom bilan ataladi: tugma "Nusxa olish" bo'lsa, xabar "Nusxa olindi" bo'ladi.
- Xato xabari nima bo'lganini va endi nima qilish kerakligini aytadi.
- Sahifada ko'rinadigan matnda faqat «kirill» yoziladi: «kirilldan lotinga», «lotindan kirillga». «Kiril» sayt nomida (Kiril Lotin Konvertor), manzillarda va faqat qidiruvda chiqadigan sarlavha, tavsif va kalit so'zlarda qoladi, chunki odamlar shunday qidiradi.
- O'zbekcha lotin matnda Oʻ, Gʻ uchun ʻ, tutuq belgisi uchun ʼ yoziladi, oddiy ' emas.
