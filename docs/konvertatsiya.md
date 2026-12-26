# O'girish qoidalari

Sayt transliteratsiya qiladi: harflar almashadi, til o'zgarmaydi. Kod `lib/` papkasida, testlar `tests/engine.test.ts` va `tests/converter.test.ts` da.

| Fayl | Vazifasi |
|---|---|
| `converter.ts` | Yozuvni aniqlash, o'zbek kirill ↔ lotin ↔ yangi lotin |
| `loanwords.ts` | Ь, Ъ va Ц ni tiklash uchun o'zlashma so'zlar |
| `protect.ts` | O'girilmaydigan qismlar |
| `letters.ts` | Harf va katta-kichiklik tekshiruvi |

## O'zbek kirill → lotin

Rasmiy 1995-yil alifbosi. Vaziyatga bog'liq harflar:

| Harf | Qoida | Misol |
|---|---|---|
| Е | So'z boshida, unli, ъ va ь dan keyin `ye`, aks holda `e` | ер → yer, лекин → lekin |
| Ц | Unlidan keyin `ts`, aks holda `s` | милиция → militsiya, цирк → sirk |
| Ъ | `ʼ`; ў dan keyin va undosh bilan е/ё/ю/я orasida yozilmaydi | маъно → maʼno, объект → obyekt |
| Ь | Yozilmaydi | альбом → albom |
| С + Ҳ | `sʼh` | Исҳоқ → Isʼhoq |
| Бюджет | `budjet` | бюджетнинг → budjetning |
| МЧЖ | `MChJ`, boshqa qisqartmalar bosh harfda | АҚШ → AQSH |
| Yil va sana | Lotinda chiziqcha bilan (imlo qoidalari, 56-band), kirillda ajratib | 2026 йил 1 сентябрь ↔ 2026-yil 1-sentabr |

Natijada doim `ʻ` (U+02BB, Oʻ va Gʻ uchun) va `ʼ` (U+02BC, tutuq belgisi) ishlatiladi.

## Lotin → o'zbek kirill

- Oʻ, Gʻ va tutuq belgisi uchun `' ʻ ’ ‘ ʼ ´ ′` va teskari apostrof qabul qilinadi. Qo'shtirnoq vazifasidagi belgi o'zgarmaydi.
- Ь, Ъ va Ц lotinda yo'qolgani uchun `loanwords.ts` ro'yxati bo'yicha tiklanadi. Ro'yxatda yo'q so'z noto'g'ri chiqishi mumkin.
- Rim raqamlari lotincha qoladi: XXI asr → XXI аср. Yakka I, V, X faqat «asr», «bob», «sinf» kabi so'z oldida raqam deb olinadi.

## O'girilmaydigan qismlar

Havola (`t.me/nom` kabi `https://` siz yozilgani ham), email, `@username`, domen, fayl nomi, HTML teg va belgi kodlari. Emoji, raqam, bo'sh joy, qator va notanish harflar ham o'zgarmaydi.

## Orqaga tiklanmaydigan holatlar

- Ruscha so'zlardagi Ы va И, Щ va Ш lotinda bir xil yoziladi.
- Ro'yxatda yo'q so'zlarda Ь, Ъ va Ц tiklanmaydi.
- Chet el nomlari: W yoki yolg'iz C bor so'z (WhatsApp, Microsoft) va `protect.ts` ro'yxatidagi nomlar lotincha qoladi. Ro'yxatda yo'q nomlar o'giriladi.
- `yod` so'zi `ёд` bo'ladi: `йод` bilan lotinda bir xil yoziladi.
