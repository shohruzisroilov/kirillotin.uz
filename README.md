# Kirillotin.uz

O'zbek matni, Word, Excel va PowerPoint fayllarini kirill, lotin va yangi lotin yozuvlari o'rtasida o'giradigan bepul sayt. Matn va fayllar serverga yuborilmaydi, hammasi brauzerda bajariladi.

**Sayt:** [kirillotin.uz](https://www.kirillotin.uz)

[![CI](https://github.com/shohruzisroilov/kirillotin.uz/actions/workflows/ci.yml/badge.svg)](https://github.com/shohruzisroilov/kirillotin.uz/actions/workflows/ci.yml)

## Imkoniyatlar

- Uchala yozuv o'rtasida ikki tomonlama o'girish, yozuvni avtomatik aniqlash
- `.docx`, `.xlsx`, `.pptx` va `.txt` fayllar; ko'rinish va formulalar saqlanadi
- Ism-familiyani lotincha yozish, o'zbek klaviaturasi, matn tekshirish, so'z sanash
- O'zbek (lotin va kirill), rus va ingliz tillaridagi interfeys
- Oflayn ishlash (PWA)

## Ishga tushirish

Node.js 22.18 yoki undan yangi versiya kerak (testlar TypeScript fayllarni to'g'ridan-to'g'ri ishga tushiradi).

```bash
git clone https://github.com/shohruzisroilov/kirillotin.uz.git
cd kirillotin.uz
npm install
npm run dev
```

Sayt http://localhost:3000 manzilida ochiladi. Env fayl kerak emas, faqat Telegram bot uchun token kerak (pastda).

| Buyruq | Vazifasi |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Production server |
| `npm test` | Testlar |
| `npm run lint` | ESLint |

## Tuzilma

| Papka | Mazmuni |
|---|---|
| `app/` | Sahifalar, metadata, sitemap |
| `components/` | Interfeys, vositalar va blog postlari |
| `lib/` | O'girish mantig'i (`converter.ts`, [qoidalar](docs/konvertatsiya.md)), fayllar (`files.ts`), tarjimalar |
| `extension/` | Chrome kengaytmasi, yig'ish: `node extension/build.mjs` |
| `tests/` | Testlar |

Texnologiyalar: Next.js 15, React 19, TypeScript, Tailwind CSS, JSZip.

## Telegram bot

[@kirillotinuz_bot](https://t.me/kirillotinuz_bot) matn va fayllarni chatning o'zida o'giradi. Mantig'i [lib/telegramBot.ts](lib/telegramBot.ts) da, Telegram xabarlarni `/api/telegram` ga yuboradi. Baza yo'q, matn va fayllar saqlanmaydi.

1. BotFather bergan tokenni Vercel'da `TELEGRAM_BOT_TOKEN` nomi bilan, faqat Production uchun qo'shing. Token kodga ham, repoga ham yozilmaydi.
2. Saytni deploy qiling.
3. https://www.kirillotin.uz/api/telegram/setup sahifasini bir marta oching. Token almashsa, 2 va 3-qadam takrorlanadi.

## Hissa qo'shish

[CONTRIBUTING.md](CONTRIBUTING.md) faylini o'qing. Xato topsangiz, [issue oching](https://github.com/shohruzisroilov/kirillotin.uz/issues/new/choose).

## Litsenziya

© 2026 [Shohruz Isroilov](https://github.com/shohruzisroilov). Barcha huquqlar himoyalangan. Kodni ruxsatsiz ishlatib bo'lmaydi, batafsil: [LICENSE](LICENSE).
