# Hissa qo'shish

Xato hisoboti, imlo tuzatishi va kod birdek foydali. Katta o'zgarishdan oldin [issue oching](https://github.com/shohruzisroilov/kirillotin.uz/issues/new/choose).

## Jarayon

1. Repozitoriyni fork qiling va `main` dan yangi branch oching.
2. Loyihani [README](README.md#ishga-tushirish) bo'yicha ishga tushiring.
3. O'zgarishni kiriting va tekshiring:

   ```bash
   npm run lint
   npx tsc --noEmit
   npm test
   npm run build
   ```

4. [Conventional Commits](https://www.conventionalcommits.org/) formatida commit qiling, masalan `fix: "ц" harfi so'z boshida noto'g'ri o'girilardi`.
5. Pull request oching.

## Qoidalar

- Foydalanuvchi matni brauzerdan chiqmasligi kerak. Uni serverga yuboradigan o'zgarish qabul qilinmaydi.
- `any` ishlatmang, uslub uchun Tailwind klasslaridan foydalaning.
- Yangi kutubxona qo'shishdan oldin issue oching.
- Dizayn qoidalari: [DESIGN.md](DESIGN.md).

## O'girish qoidalarini o'zgartirish

Asosiy mantiq [lib/converter.ts](lib/converter.ts) faylida, qabul qilingan qoidalar [docs/konvertatsiya.md](docs/konvertatsiya.md) da.

- `latinToCyrillicPairs` ro'yxatida uzun birikmalar oldin turadi (`shch`, `sh`, `s`). Bu tartibni buzmang.
- Har bir o'zgarish uchun `tests/engine.test.ts` ga test qo'shing.
- Pull requestda kiritilgan matn, oldingi va yangi natijani yozing. Imkon bo'lsa, rasmiy imlo qoidasiga havola bering.

Pull request yuborib, muallifga hissangizni loyihada cheklovsiz ishlatish, o'zgartirish va tarqatish huquqini berasiz. Loyiha shartlari: [LICENSE](LICENSE).
