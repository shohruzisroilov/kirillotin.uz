export type Locale = "uz-cyr" | "uz-lat" | "ru" | "en";

export interface TranslationDict {
  metaTitle: string;
  metaDesc: string;
  logoSub: string;
  navAbout: string;
  navFeatures: string;
  navHowItWorks: string;
  navFaq: string;
  navBlog: string;
  navTools: string;
  navContact: string;
  navDonate: string;
  contactTooltip: string;
  themeToggleDark: string;
  themeToggleLight: string;
  
  // Hero
  heroBadge: string;
  heroTitlePre: string;
  heroTitleHighlight: string;
  heroTitlePost: string;
  heroSubtitle: string;

  // Uploader
  uploaderTitle: string;
  uploaderDropzone: string;
  uploaderProcessing: string;
  uploaderConverting: string;
  uploaderReady: string;
  uploaderDownload: string;
  uploaderRemove: string;
  uploaderErrFormat: string;
  uploaderErrSize: string;
  uploaderErrEmpty: string;
  uploaderErrUnknown: string;
  uploaderErrRead: string;
  uploaderBadge: string;

  // Converter Panels
  panelInputHeader: string;
  panelInputClear: string;
  panelInputPlaceholder: string;
  panelOutputHeader: string;
  panelOutputCopy: string;
  panelOutputCopied: string;
  shareTelegram: string;
  shareText: string;
  panelOutputDownload: string;
  panelOutputPlaceholder: string;
  panelCharCount: string;
  panelWordCount: string;
  panelPasteShortcut: string;
  panelPasteAction: string;
  panelAutoNotice: string;
  panelDownloadTxt: string;
  panelDownloadDocx: string;
  panelQuickClear: string;

  // Scripts
  scriptCyrillic: string;
  scriptLatinOld: string;
  scriptLatinNew: string;
  scriptAuto: string;
  scriptSwap: string;
  scriptOldBadge: string;
  scriptNewBadge: string;
  scriptFromLabel: string;
  scriptToLabel: string;

  // How It Works
  howItWorksEyebrow: string;
  howItWorksTitle: string;
  howItWorksSubtitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;

  // Features
  featuresEyebrow: string;
  featuresTitle: string;
  featuresSubtitle: string;
  feat1Title: string;
  feat1Desc: string;
  feat2Title: string;
  feat2Desc: string;
  feat3Title: string;
  feat3Desc: string;
  feat4Title: string;
  feat4Desc: string;
  feat5Title: string;
  feat5Desc: string;
  feat6Title: string;
  feat6Desc: string;

  // About & Legacy
  aboutEyebrow: string;
  aboutTitle: string;
  aboutDesc1: string;
  aboutDesc2: string;
  featuresPrivacyEyebrow: string;
  featuresPrivacyTitle: string;
  featuresPrivacyDesc: string;
  featuresWordEyebrow: string;
  featuresWordTitle: string;
  featuresWordDesc: string;
  featuresFootnote: string;

  // Blog Section on Home & Pages
  blogEyebrow: string;
  blogTitle: string;
  blogSubtitle: string;
  blogViewAll: string;
  blogReadTime: string;
  blogReadMore: string;
  blogBackToHome: string;
  blogAllPosts: string;
  blogSearchPlaceholder: string;
  blogCtaTitle: string;
  blogCtaSubtitle: string;
  blogCtaButton: string;
  blogRelatedTitle: string;
  blogScriptToggle: string;

  // FAQ
  faqEyebrow: string;
  faqTitle: string;
  faqSubtitle: string;
  faqQ1: string;
  faqA1: string;
  faqQ2: string;
  faqA2: string;
  faqQ3: string;
  faqA3: string;
  faqQ4: string;
  faqA4: string;
  faqQ5: string;
  faqA5: string;
  faqQ6: string;
  faqA6: string;
  faqQ7: string;
  faqA7: string;
  faqQ8: string;
  faqA8: string;

  // SEO Content Table
  seoAlphabetEyebrow: string;
  seoAlphabetTitle: string;
  seoAlphabetDesc: string;
  seoThCyr: string;
  seoThLat: string;
  seoThExCyr: string;
  seoThExLat: string;
  seoRulesEyebrow: string;
  seoRulesTitle: string;
  seoHistoryEyebrow: string;
  seoHistoryTitle: string;

  // Modals
  modalDonateTitle: string;
  modalDonateDesc: string;
  modalDonateCopy: string;
  modalDonateCopied: string;
  modalDonateCopiedToast: string;
  modalDonateHolder: string;
  modalDonateButton: string;
  modalDonateCardLabel: string;
  modalDonateCardHolderLabel: string;
  modalContactTitle: string;
  modalContactDesc: string;
  modalContactLink: string;
  modalContactItServices: string;
  modalContactItDesc: string;
  modalContactSuggest: string;
  modalContactSuggestDesc: string;
  modalClose: string;

  // Footer
  footerDesc: string;
  footerNavTitle: string;
  footerScriptsTitle: string;
  footerToolsTitle: string;
  footerContactTitle: string;
  footerPrivacyNote: string;
  footerAllRights: string;

  // Toasts & PWA
  toastNoTextToCopy: string;
  toastCopied: string;
  toastCopyError: string;
  toastNoTextToDownload: string;
  toastCleared: string;
  toastUndo: string;
  toastFileLoaded: string;
  toastFileLoadError: string;
  offlineToast: string;
  onlineToast: string;
  pwaInstallTitle: string;
  pwaInstallDesc: string;
  pwaInstallBtn: string;
  pwaInstallDismiss: string;
  pwaBadgeOffline: string;

  // Redesign
  heroEyebrow: string;
  trustLocal: string;
  panelTrySample: string;
  panelUploadFile: string;
  panelDropHere: string;
  panelDropHint: string;
  panelSpecialChars: string;
  panelAutoTag: string;
  shortcutCopy: string;
  shortcutClear: string;
  specimenCaption: string;
  navHome: string;
  blogToc: string;
  blogShare: string;
  blogLinkCopied: string;
  blogNoResults: string;
  blogClearSearch: string;
  blogPostsCount: string;
  blogLatest: string;
  blogPublished: string;
  quickTitle: string;
  quickHint: string;
  quickPlaceholder: string;
  quickResult: string;
  quickOpenFull: string;
  notFoundEyebrow: string;
  notFoundTitle: string;
  notFoundText: string;
  notFoundHome: string;
  notFoundPopular: string;
  errorTitle: string;
  errorText: string;
  errorRetry: string;
}

export const translations: Record<Locale, TranslationDict> = {
  "uz-lat": {
    metaTitle: "Kirildan Lotinga va Lotindan Kirilga — Кирил Лотин Онлайн",
    metaDesc: "Кирилдан лотинга ва лотиндан кирилга бепул ўгириш. Kiril lotin konvertor: matn, Word (.docx) va .txt fayllarni bir zumda, ro'yxatdan o'tmasdan o'giring.",
    logoSub: "kirillotin.uz",
    navAbout: "Sayt haqida",
    navFeatures: "Imkoniyatlar",
    navHowItWorks: "Qanday ishlaydi?",
    navFaq: "Savollar",
    navBlog: "Blog",
    navTools: "Vositalar",
    navContact: "Bogʻlanish",
    navDonate: "Donat",
    contactTooltip: "Dasturchi bilan bogʻlanish",
    themeToggleDark: "Tungi rejimga oʻtish",
    themeToggleLight: "Kun rejimiga oʻtish",

    heroBadge: "✨ 100% Bepul, Tezkor va Maxfiy Konvertor",
    heroTitlePre: "Kirildan lotinga va lotindan kirilga",
    heroTitleHighlight: "",
    heroTitlePost: "",
    heroSubtitle: "Matnni yozing yoki qoʻying, natija darhol chiqadi.",

    uploaderTitle: "Hujjat yuklash",
    uploaderDropzone: "Faylni tanlang yoki shu yerga tashlang (.txt, .docx · maks 5MB)",
    uploaderProcessing: "Fayl yuklanmoqda...",
    uploaderConverting: "Konvertatsiya qilinmoqda...",
    uploaderReady: "Tayyor",
    uploaderDownload: "Yuklab olish",
    uploaderRemove: "Faylni tozalash",
    uploaderErrFormat: "Faqat .txt yoki .docx fayllar qabul qilinadi",
    uploaderErrSize: "Fayl hajmi 5MB dan oshmasligi kerak",
    uploaderErrEmpty: "Fayl boʻsh yoki oʻqib boʻlmadi",
    uploaderErrUnknown: "Nomaʼlum fayl turi",
    uploaderErrRead: "Faylni oʻqishda xatolik yuz berdi",
    uploaderBadge: "DOCX & TXT",

    panelInputHeader: "Matn kiritish",
    panelInputClear: "Tozalash",
    panelInputPlaceholder: "Matnni shu yerga yozing yoki qoʻying",
    panelOutputHeader: "Natija",
    panelOutputCopy: "Nusxalash",
    panelOutputCopied: "Nusxalandi!",
    shareTelegram: "Telegramda ulashish",
    shareText: "Kiril ↔ lotin: matn va Word fayllarni bepul oʻgiradigan sayt",
    panelOutputDownload: "Yuklab olish",
    panelOutputPlaceholder: "Natija shu yerda chiqadi",
    panelCharCount: "belgi",
    panelWordCount: "soʻz",
    panelPasteShortcut: "Ctrl + V — matn qoʻyish",
    panelPasteAction: "Qoʻyish",
    panelAutoNotice: "Matn kiritishingiz bilan natija avtomatik hosil boʻladi.",
    panelDownloadTxt: "Matn fayl (.txt)",
    panelDownloadDocx: "Word hujjati (.docx)",
    panelQuickClear: "Tozalash",

    scriptCyrillic: "Kirill",
    scriptLatinOld: "Lotin",
    scriptLatinNew: "Yangi lotin",
    scriptAuto: "Avtomatik aniqlash",
    scriptSwap: "Almashtirish",
    scriptOldBadge: "Oʻ, Gʻ, Sh, Ch",
    scriptNewBadge: "Ö, Ğ, Ş, Ç",
    scriptFromLabel: "Qaysi yozuvdan:",
    scriptToLabel: "Qaysi yozuvga:",

    howItWorksEyebrow: "Qoʻllanma",
    howItWorksTitle: "Qanday ishlatiladi",
    howItWorksSubtitle: "Matnlaringizni uchta oson va tushunarli qadamda kerakli yozuvga oʻgiring",
    step1Title: "Matnni yozing yoki qoʻying",
    step1Desc: "Word faylni ham yuklash mumkin.",
    step2Title: "Natija darhol chiqadi",
    step2Desc: "Matn kirillmi yoki lotinmi, sayt oʻzi aniqlaydi.",
    step3Title: "Nusxalang yoki yuklab oling",
    step3Desc: "Word fayl yana Word fayl boʻlib qaytadi.",

    featuresEyebrow: "Afzalliklar",
    featuresTitle: "Nimasi qulay",
    featuresSubtitle: "Kirilllotin.uz qulay, zamonaviy va tezkor transliteratsiya uchun barcha qulayliklarni taklif etadi",
    feat1Title: "Bepul",
    feat1Desc: "Pul toʻlash va roʻyxatdan oʻtish shart emas. Reklama ham yoʻq.",
    feat2Title: "Matn sizda qoladi",
    feat2Desc: "Hech narsa internetga yuborilmaydi. Bir marta ochgandan keyin internetsiz ham ishlaydi.",
    feat3Title: "Word fayl buzilmaydi",
    feat3Desc: "Jadval, rasm va shriftlar oʻz joyida qoladi, faqat harflar oʻzgaradi.",
    feat4Title: "Fayllarni oʻgirish",
    feat4Desc: "MS Word (.docx) va matnli (.txt) fayllarni jadvallar, ranglar va matn formatlashini 100% toʻliq saqlagan holda oʻgiring.",
    feat5Title: "Nusxalash va yuklab olish",
    feat5Desc: "Natijani bir tugma bilan buferga nusxalang yoki toʻgʻridan-toʻgʻri .txt va .docx formatlarida yuklab oling.",
    feat6Title: "Qulay va bepul foydalanish",
    feat6Desc: "Hech qanday toʻlov yoki roʻyxatdan oʻtish talab etilmaydi. Barcha amallar faqat brauzeringizda xavfsiz bajariladi.",

    aboutEyebrow: "Loyiha haqida",
    aboutTitle: "Kirilllotin.uz — Milliy transliteratsiya platformasi",
    aboutDesc1: "Oʻzbek tilidagi matnlarni Kirill, Eski lotin va Yangi lotin yozuvlari oʻrtasida bir zumda konvertatsiya qilish uchun yaratilgan zamonaviy onlayn platforma. Barcha hisob-kitoblar faqat brauzeringizda amalga oshiriladi va maʼlumotlar serverga yuborilmaydi.",
    aboutDesc2: "Word (.docx) formatidagi rasmiy hujjatlar, jadvallar va turli matn formatlashlari toʻliq oʻz holicha saqlab qolinadi.",
    featuresPrivacyEyebrow: "Maxfiylik",
    featuresPrivacyTitle: "Matningiz serverga yuborilmaydi",
    featuresPrivacyDesc: "Barcha konvertatsiya jarayoni sizning brauzeringizda amalga oshiriladi. Biz ham, boshqa hech kim ham yozganingizni koʻrmaydi. Bir marta ochilgandan keyin sayt internetsiz ham ishlayveradi.",
    featuresWordEyebrow: "Hujjatlar",
    featuresWordTitle: "Word (.docx) fayllarni formatlash bilan oʻgirish",
    featuresWordDesc: "Maxsus MS Word (.docx) faylini yuklang. Konvertor ichidagi barcha ranglar, jadvallar va formatlash elementlarini saqlab qolgan holda matnni oʻgirib beradi.",
    featuresFootnote: "Bepul. Roʻyxatdan oʻtish yoʻq. Reklama yoʻq.",

    blogEyebrow: "Foydali maqolalar",
    blogTitle: "Maqolalar",
    blogSubtitle: "Kirill va lotin yozuvi qoidalari, tarixiy bosqichlar va Word hujjatlari bilan ishlash boʻyicha maqolalar",
    blogViewAll: "Hamma maqolalar",
    blogReadTime: "daqiqa oʻqish",
    blogReadMore: "Batafsil oʻqish",
    blogBackToHome: "Bosh sahifaga",
    blogAllPosts: "Barcha maqolalar",
    blogSearchPlaceholder: "Maqolalarni qidirish...",
    blogCtaTitle: "Matn yoki faylni hoziroq oʻgiring",
    blogCtaSubtitle: "Bepul, tezkor va maxfiylikni saqlovchi onlayn konvertor.",
    blogCtaButton: "Konvertorga oʻtish",
    blogRelatedTitle: "Mavzuga doir boshqa maqolalar",
    blogScriptToggle: "Yozuv turi:",

    faqEyebrow: "Savollar va javoblar",
    faqTitle: "Savollar",
    faqSubtitle: "Javob topmasangiz, Telegramda yozing.",
    faqQ1: "Qanday foydalanaman?",
    faqA1: "Matnni chap tomonga yozing yoki qoʻying. Oʻgirilgani oʻng tomonda darhol chiqadi. Telefonda natija pastda chiqadi.",
    faqQ2: "Pullikmi?",
    faqA2: "Yoʻq, bepul. Roʻyxatdan oʻtish ham shart emas.",
    faqQ3: "Word faylni oʻgirsa boʻladimi?",
    faqA3: "Ha. «Fayl yuklash» tugmasini bosib, .docx faylni tanlang. Jadval, rasm va shriftlar oʻz joyida qoladi, faqat harflar oʻzgaradi.",
    faqQ4: "Matnim biror joyda saqlanadimi?",
    faqA4: "Yoʻq. Oʻgirish telefoningiz yoki kompyuteringizning oʻzida bajariladi, matn internetga yuborilmaydi.",
    faqQ5: "Lotin va yangi lotin farqi nima?",
    faqA5: "Lotin — hozir maktab va hujjatlarda ishlatiladigan yozuv: Oʻ, Gʻ, Sh, Ch. Yangi lotin — 2021-yilgi loyiha, unda Ö, Ğ, Ş, Ç harflari bor. Koʻpincha oddiy lotin kerak boʻladi.",
    faqQ6: "Soʻz notoʻgʻri oʻgirilsa-chi?",
    faqA6: "Telegramda @Shohruz_Isroilov ga yozing, tuzatib qoʻyaman.",
    faqQ7: "Mobil qurilmalarda qulay ishlaydimi?",
    faqA7: "Ha, saytimiz smartfonlar va planshetlar uchun toʻliq moslashtirilgan. Kichik ekranlarda converter vertikal qulay koʻrinishga oʻtadi va bir qoʻl bilan boshqarish imkonini beradi.",
    faqQ8: "Biror soʻz notoʻgʻri oʻgirilsa nima qilish kerak?",
    faqA8: "Bizga Telegram orqali bogʻlanishingiz mumkin (@Shohruz_Isroilov). Imlo xatolari va takliflar tezkor ravishda koʻrib chiqiladi va tuzatiladi.",

    seoAlphabetEyebrow: "Alifbo",
    seoAlphabetTitle: "Kirill va lotin harflari",
    seoAlphabetDesc: "Har bir kirill harfi lotinda qanday yozilishi, misol bilan.",
    seoThCyr: "Kirill (Cyrillic)",
    seoThLat: "Lotin (Latin)",
    seoThExCyr: "Misol (Kirill)",
    seoThExLat: "Misol (Lotin)",
    seoRulesEyebrow: "Qoidalar",
    seoRulesTitle: "Kiril va lotin yozuvi imlo qoidalari",
    seoHistoryEyebrow: "Tarix",
    seoHistoryTitle: "Oʻzbek yozuvi va transliteratsiya tarixi",

    modalDonateTitle: "Loyihani qoʻllab-quvvatlash",
    modalDonateDesc: "Sayt bepul va reklamasiz. Server xarajatiga yordam bermoqchi boʻlsangiz, shu kartaga oʻtkazishingiz mumkin.",
    modalDonateCopy: "Nusxa olish",
    modalDonateCopied: "Nusxalandi!",
    modalDonateCopiedToast: "Karta raqami nusxalandi",
    modalDonateHolder: "Shohruz Isroilov",
    modalDonateButton: "Karta raqamini nusxalash",
    modalDonateCardLabel: "Humo karta raqami",
    modalDonateCardHolderLabel: "Karta egasi",
    modalContactTitle: "Bogʻlanish",
    modalContactDesc: "Agar sizda takliflar boʻlsa yoki IT loyihalar boʻyicha hamkorlik qilmoqchi boʻlsangiz, men bilan bogʻlanishingiz mumkin:",
    modalContactLink: "Telegram orqali yozish",
    modalContactItServices: "IT xizmatlari",
    modalContactItDesc: "Veb-sayt, mobil ilova, dastur yoki boshqa IT loyiha buyurtmasi uchun",
    modalContactSuggest: "Muammo yoki taklif",
    modalContactSuggestDesc: "Saytda xato topdingizmi yoki yaxshilash uchun taklifingiz bormi?",
    modalClose: "Yopish",

    footerDesc: "Oʻzbekcha matn va Word fayllarni kirildan lotinga va lotindan kirilga oʻgiradigan bepul sayt.",
    footerNavTitle: "Sahifalar",
    footerScriptsTitle: "Yozuv tizimlari",
    footerToolsTitle: "Fayllar & Xizmatlar",
    footerContactTitle: "Bogʻlanish",
    footerPrivacyNote: "Matningiz hech qayerga yuborilmaydi.",
    footerAllRights: "Barcha huquqlar himoyalangan.",

    toastNoTextToCopy: "Nusxalash uchun matn mavjud emas",
    toastCopied: "Nusxa buferga olindi",
    toastCopyError: "Nusxalashda xatolik yuz berdi",
    toastNoTextToDownload: "Yuklab olish uchun matn mavjud emas",
    toastCleared: "Matn tozalandi",
    toastUndo: "Bekor qilish",
    toastFileLoaded: '"{name}" fayli muvaffaqiyatli yuklandi',
    toastFileLoadError: "Faylni yuklashda xatolik yuz berdi",
    offlineToast: "Internet uzildi. Konvertor oflayn rejimda ishlamoqda.",
    onlineToast: "Internet aloqasi tiklandi.",
    pwaInstallTitle: "Ilovani oʻrnatish",
    pwaInstallDesc: "Kirill ↔ Lotin konvertorini tezkor ochish uchun ilova sifatida oʻrnating.",
    pwaInstallBtn: "Oʻrnatish",
    pwaInstallDismiss: "Keyinroq",
    pwaBadgeOffline: "Oflayn rejim",
    heroEyebrow: "Bepul · Roʻyxatdan oʻtishsiz · Reklamasiz",
    trustLocal: "Matningiz hech qayerga yuborilmaydi",
    panelTrySample: "Namuna bilan sinab koʻrish",
    panelUploadFile: "Fayl yuklash",
    panelDropHere: "Faylni shu yerga qoʻyib yuboring",
    panelDropHint: ".docx yoki .txt · 5 MB gacha",
    panelSpecialChars: "Maxsus harflar",
    panelAutoTag: "avto",
    shortcutCopy: "nusxalash",
    shortcutClear: "tozalash",
    specimenCaption: "Bir soʻz, ikki yozuv",
    navHome: "Bosh sahifa",
    blogToc: "Mundarija",
    blogShare: "Ulashish",
    blogLinkCopied: "Havola nusxalandi",
    blogNoResults: "Bu soʻrov boʻyicha maqola topilmadi.",
    blogClearSearch: "Qidiruvni tozalash",
    blogPostsCount: "{n} ta maqola",
    blogLatest: "Yangi maqola",
    blogPublished: "Chop etilgan",
    quickTitle: "Tezkor oʻgiruvchi",
    quickHint: "Kirill yoki lotin matn yozing — yozuv avtomatik aniqlanadi.",
    quickPlaceholder: "Matnni shu yerga yozing yoki qoʻying…",
    quickResult: "Natija",
    quickOpenFull: "Toʻliq konvertor",
    notFoundEyebrow: "404 · Xato",
    notFoundTitle: "Sahifa topilmadi",
    notFoundText: "Havola eskirgan yoki manzil notoʻgʻri yozilgan boʻlishi mumkin. Konvertorga qayting yoki quyidagi maqolalardan birini oching.",
    notFoundHome: "Konvertorga qaytish",
    notFoundPopular: "Koʻp oʻqiladigan maqolalar",
    errorTitle: "Nimadir notoʻgʻri ketdi",
    errorText: "Sahifani qayta yuklab koʻring. Kiritgan matningiz brauzeringizda saqlanib qoladi.",
    errorRetry: "Qayta urinish",
  },

  "uz-cyr": {
    metaTitle: "Кирилдан лотинга ва лотиндан кирилга — Kiril Lotin Onlayn",
    metaDesc: "Kirildan lotinga va lotindan kirilga bepul o'girish. Кирил лотин конвертор: матн, Word (.docx) ва .txt файлларни бир зумда, рўйхатдан ўтмасдан ўгиринг.",
    logoSub: "kirillotin.uz",
    navAbout: "Сайт ҳақида",
    navFeatures: "Имкониятлар",
    navHowItWorks: "Қандай ишлайди?",
    navFaq: "Саволлар",
    navBlog: "Блог",
    navTools: "Воситалар",
    navContact: "Боғланиш",
    navDonate: "Донат",
    contactTooltip: "Дастурчи билан боғланиш",
    themeToggleDark: "Тунги режимга ўтиш",
    themeToggleLight: "Кун режимига ўтиш",

    heroBadge: "✨ 100% Бепул, Тезкор ва Махфий Конвертор",
    heroTitlePre: "Кирилдан лотинга ва лотиндан кирилга",
    heroTitleHighlight: "",
    heroTitlePost: "",
    heroSubtitle: "Матнни ёзинг ёки қўйинг, натижа дарҳол чиқади.",

    uploaderTitle: "Ҳужжат юклаш",
    uploaderDropzone: "Файлни танланг ёки шу ерга ташланг (.txt, .docx · макс 5MB)",
    uploaderProcessing: "Файл юкланмоқда...",
    uploaderConverting: "Конвертация қилинмоқда...",
    uploaderReady: "Тайёр",
    uploaderDownload: "Юклаб олиш",
    uploaderRemove: "Файлни тозалаш",
    uploaderErrFormat: "Фақат .txt ёки .docx файллар қабул қилинади",
    uploaderErrSize: "Файл ҳажми 5MB дан ошмаслиги керак",
    uploaderErrEmpty: "Файл бўш ёки ўқиб бўлмади",
    uploaderErrUnknown: "Номаълум файл тури",
    uploaderErrRead: "Файлни ўқишда хатолик юз берди",
    uploaderBadge: "DOCX & TXT",

    panelInputHeader: "Матн киритиш",
    panelInputClear: "Тозалаш",
    panelInputPlaceholder: "Матнни шу ерга ёзинг ёки қўйинг",
    panelOutputHeader: "Натижа",
    panelOutputCopy: "Нусхалаш",
    panelOutputCopied: "Нусхаланди!",
    shareTelegram: "Телеграмда улашиш",
    shareText: "Кирил ↔ лотин: матн ва Word файлларни бепул ўгирадиган сайт",
    panelOutputDownload: "Юклаб олиш",
    panelOutputPlaceholder: "Натижа шу ерда чиқади",
    panelCharCount: "белги",
    panelWordCount: "сўз",
    panelPasteShortcut: "Ctrl + V — матн қўйиш",
    panelPasteAction: "Қўйиш",
    panelAutoNotice: "Матн киритишингиз билан натижа автоматик ҳосил бўлади.",
    panelDownloadTxt: "Матн файл (.txt)",
    panelDownloadDocx: "Word ҳужжати (.docx)",
    panelQuickClear: "Тозалаш",

    scriptCyrillic: "Кирилл",
    scriptLatinOld: "Лотин",
    scriptLatinNew: "Янги лотин",
    scriptAuto: "Автоматик аниқлаш",
    scriptSwap: "Алмаштириш",
    scriptOldBadge: "Oʻ, Gʻ, Sh, Ch",
    scriptNewBadge: "Ö, Ğ, Ş, Ç",
    scriptFromLabel: "Қайси ёзувдан:",
    scriptToLabel: "Қайси ёзувга:",

    howItWorksEyebrow: "Қўлланма",
    howItWorksTitle: "Қандай ишлатилади",
    howItWorksSubtitle: "Матнларингизни учта осон ва тушунарли қадамда керакли ёзувга ўгиринг",
    step1Title: "Матнни ёзинг ёки қўйинг",
    step1Desc: "Word файлни ҳам юклаш мумкин.",
    step2Title: "Натижа дарҳол чиқади",
    step2Desc: "Матн кириллми ёки лотинми, сайт ўзи аниқлайди.",
    step3Title: "Нусхаланг ёки юклаб олинг",
    step3Desc: "Word файл яна Word файл бўлиб қайтади.",

    featuresEyebrow: "Афзалликлар",
    featuresTitle: "Нимаси қулай",
    featuresSubtitle: "Kirilllotin.uz қулай, замонавий ва тезкор транслитерация учун барча қулайликларни таклиф этади",
    feat1Title: "Бепул",
    feat1Desc: "Пул тўлаш ва рўйхатдан ўтиш шарт эмас. Реклама ҳам йўқ.",
    feat2Title: "Матн сизда қолади",
    feat2Desc: "Ҳеч нарса интернетга юборилмайди. Бир марта очгандан кейин интернетсиз ҳам ишлайди.",
    feat3Title: "Word файл бузилмайди",
    feat3Desc: "Жадвал, расм ва шрифтлар ўз жойида қолади, фақат ҳарфлар ўзгаради.",
    feat4Title: "Файлларни ўгириш",
    feat4Desc: "MS Word (.docx) ва матнли (.txt) файлларни жадваллар, ранглар ва матн форматлашини 100% тўлиқ сақлаган ҳолда ўгиринг.",
    feat5Title: "Нусхалаш ва юклаб олиш",
    feat5Desc: "Натижани бир тугма билан буферга нусхаланг ёки тўғридан-тўғри .txt ва .docx форматларида юклаб олинг.",
    feat6Title: "Қулай ва бепул фойдаланиш",
    feat6Desc: "Ҳеч қандай тўлов ёки рўйхатдан ўтиш талаб этилмайди. Барча амаллар фақат браузерингизда хавфсиз бажарилади.",

    aboutEyebrow: "Лойиҳа ҳақида",
    aboutTitle: "Kirilllotin.uz — Миллий транслитерация платформаси",
    aboutDesc1: "Ўзбек тилидаги матнларни Кирилл, Эски лотин ва Янги лотин ёзувлари ўртасида бир зумда конвертация қилиш учун яратилган замонавий онлайн платформа. Барча ҳисоб-китоблар фақат браузерингизда амалга оширилади ва маълумотлар серверга юборилмайди.",
    aboutDesc2: "Word (.docx) форматидаги расмий ҳужжатлар, жадваллар ва турли матн форматлашлари тўлиқ ўз ҳолича сақлаб қолинади.",
    featuresPrivacyEyebrow: "Махфийлик",
    featuresPrivacyTitle: "Матнингиз серверга юборилмайди",
    featuresPrivacyDesc: "Барча конвертация жараёни сизнинг браузерингизда амалга оширилади. Биз ҳам, бошқа ҳеч ким ҳам ёзганингизни кўрмайди. Бир марта очилгандан кейин сайт интернетсиз ҳам ишлайверади.",
    featuresWordEyebrow: "Ҳужжатлар",
    featuresWordTitle: "Word (.docx) файлларни форматлаш билан ўгириш",
    featuresWordDesc: "Махсус MS Word (.docx) файлини юкланг. Конвертор ичидаги барча ранглар, жадваллар ва форматлаш элементларини сақлаб қолган ҳолда матнни ўгириб беради.",
    featuresFootnote: "Бепул. Рўйхатдан ўтиш йўқ. Реклама йўқ.",

    blogEyebrow: "Фойдали мақолалар",
    blogTitle: "Мақолалар",
    blogSubtitle: "Кирилл ва лотин ёзуви қоидалари, тарихий босқичлар ва Word ҳужжатлари билан ишлаш бўйича мақолалар",
    blogViewAll: "Ҳамма мақолалар",
    blogReadTime: "дақиқа ўқиш",
    blogReadMore: "Батафсил ўқиш",
    blogBackToHome: "Бош саҳифага",
    blogAllPosts: "Барча мақолалар",
    blogSearchPlaceholder: "Мақолаларни қидириш...",
    blogCtaTitle: "Матн ёки файлни ҳозироқ ўгиринг",
    blogCtaSubtitle: "Бепул, тезкор ва махфийликни сақловчи онлайн конвертор.",
    blogCtaButton: "Конверторга ўтиш",
    blogRelatedTitle: "Мавзуга доир бошқа мақолалар",
    blogScriptToggle: "Ёзув тури:",

    faqEyebrow: "Саволлар ва жавоблар",
    faqTitle: "Саволлар",
    faqSubtitle: "Жавоб топмасангиз, Телеграмда ёзинг.",
    faqQ1: "Қандай фойдаланаман?",
    faqA1: "Матнни чап томонга ёзинг ёки қўйинг. Ўгирилгани ўнг томонда дарҳол чиқади. Телефонда натижа пастда чиқади.",
    faqQ2: "Пулликми?",
    faqA2: "Йўқ, бепул. Рўйхатдан ўтиш ҳам шарт эмас.",
    faqQ3: "Word файлни ўгирса бўладими?",
    faqA3: "Ҳа. «Файл юклаш» тугмасини босиб, .docx файлни танланг. Жадвал, расм ва шрифтлар ўз жойида қолади, фақат ҳарфлар ўзгаради.",
    faqQ4: "Матним бирор жойда сақланадими?",
    faqA4: "Йўқ. Ўгириш телефонингиз ёки компютерингизнинг ўзида бажарилади, матн интернетга юборилмайди.",
    faqQ5: "Лотин ва янги лотин фарқи нима?",
    faqA5: "Лотин — ҳозир мактаб ва ҳужжатларда ишлатиладиган ёзув: Oʻ, Gʻ, Sh, Ch. Янги лотин — 2021 йилги лойиҳа, унда Ö, Ğ, Ş, Ç ҳарфлари бор. Кўпинча оддий лотин керак бўлади.",
    faqQ6: "Сўз нотўғри ўгирилса-чи?",
    faqA6: "Телеграмда @Shohruz_Isroilov га ёзинг, тузатиб қўяман.",
    faqQ7: "Мобил қурилмаларда қулай ишлайдими?",
    faqA7: "Ҳа, сайтимиз смартфонлар ва планшетлар учун тўлиқ мослаштирилган. Кичик экранларда converter вертикал қулай кўринишга ўтади ва бир қўл билан бошқариш имконини беради.",
    faqQ8: "Бирор сўз нотўғри ўгирилса нима қилиш керак?",
    faqA8: "Бизга Telegram орқали боғланишингиз мумкин (@Shohruz_Isroilov). Имло хатолари ва таклифлар тезкор равишда кўриб чиқилади ва тузатилади.",

    seoAlphabetEyebrow: "Алифбо",
    seoAlphabetTitle: "Кирилл ва лотин ҳарфлари",
    seoAlphabetDesc: "Ҳар бир кирилл ҳарфи лотинда қандай ёзилиши, мисол билан.",
    seoThCyr: "Кирилл",
    seoThLat: "Лотин",
    seoThExCyr: "Мисол (Кирилл)",
    seoThExLat: "Мисол (Лотин)",
    seoRulesEyebrow: "Қоидалар",
    seoRulesTitle: "Кирил ва лотин ёзуви имло қоидалари",
    seoHistoryEyebrow: "Тарих",
    seoHistoryTitle: "Ўзбек ёзуви ва транслитерация тарихи",

    modalDonateTitle: "Лойиҳани қўллаб-қувватлаш",
    modalDonateDesc: "Сайт бепул ва рекламасиз. Сервер харажатига ёрдам бермоқчи бўлсангиз, шу картага ўтказишингиз мумкин.",
    modalDonateCopy: "Нусха олиш",
    modalDonateCopied: "Нусхаланди!",
    modalDonateCopiedToast: "Карта рақами нусхаланди",
    modalDonateHolder: "Шоҳруз Исроилов",
    modalDonateButton: "Карта рақамини нусхалаш",
    modalDonateCardLabel: "Humo карта рақами",
    modalDonateCardHolderLabel: "Карта эгаси",
    modalContactTitle: "Боғланиш",
    modalContactDesc: "Агар сизда таклифлар бўлса ёки IT лойиҳалар бўйича ҳамкорлик қилмоқчи бўлсангиз, мен билан боғланишингиз мумкин:",
    modalContactLink: "Телеграм орқали ёзиш",
    modalContactItServices: "IT хизматлари",
    modalContactItDesc: "Веб-сайт, мобил илова, дастур ёки бошқа IT лойиҳа буюртмаси учун",
    modalContactSuggest: "Муаммо ёки таклиф",
    modalContactSuggestDesc: "Сайтда хато топдингизми ёки яхшилаш учун таклифингиз борми?",
    modalClose: "Ёпиш",

    footerDesc: "Ўзбекча матн ва Word файлларни кирилдан лотинга ва лотиндан кирилга ўгирадиган бепул сайт.",
    footerNavTitle: "Саҳифалар",
    footerScriptsTitle: "Ёзув тизимлари",
    footerToolsTitle: "Файллар & Хизматлар",
    footerContactTitle: "Боғланиш",
    footerPrivacyNote: "Матнингиз ҳеч қаерга юборилмайди.",
    footerAllRights: "Барча ҳуқуқлар ҳимояланган.",

    toastNoTextToCopy: "Нусхалаш учун матн мавжуд эмас",
    toastCopied: "Нусха буферга олинди",
    toastCopyError: "Нусхалашда хатолик юз берди",
    toastNoTextToDownload: "Юклаб олиш учун матн мавжуд эмас",
    toastCleared: "Матн тозаланди",
    toastUndo: "Бекор қилиш",
    toastFileLoaded: '"{name}" файли муваффақиятли юкланди',
    toastFileLoadError: "Файлни юклашда хатолик юз берди",
    offlineToast: "Интернет узилди. Конвертор офлайн режимда ишламоқда.",
    onlineToast: "Интернет алоқаси тикланди.",
    pwaInstallTitle: "Иловани ўрнатиш",
    pwaInstallDesc: "Кирилл ↔ Лотин конверторини тезкор очиш учун илова сифатида ўрнатинг.",
    pwaInstallBtn: "Ўрнатиш",
    pwaInstallDismiss: "Кейинроқ",
    pwaBadgeOffline: "Офлайн режим",
    heroEyebrow: "Бепул · Рўйхатдан ўтишсиз · Рекламасиз",
    trustLocal: "Матнингиз ҳеч қаерга юборилмайди",
    panelTrySample: "Намуна билан синаб кўриш",
    panelUploadFile: "Файл юклаш",
    panelDropHere: "Файлни шу ерга қўйиб юборинг",
    panelDropHint: ".docx ёки .txt · 5 МБ гача",
    panelSpecialChars: "Махсус ҳарфлар",
    panelAutoTag: "авто",
    shortcutCopy: "нусхалаш",
    shortcutClear: "тозалаш",
    specimenCaption: "Бир сўз, икки ёзув",
    navHome: "Бош саҳифа",
    blogToc: "Мундарижа",
    blogShare: "Улашиш",
    blogLinkCopied: "Ҳавола нусхаланди",
    blogNoResults: "Бу сўров бўйича мақола топилмади.",
    blogClearSearch: "Қидирувни тозалаш",
    blogPostsCount: "{n} та мақола",
    blogLatest: "Янги мақола",
    blogPublished: "Чоп этилган",
    quickTitle: "Тезкор ўгирувчи",
    quickHint: "Кирилл ёки лотин матн ёзинг — ёзув автоматик аниқланади.",
    quickPlaceholder: "Матнни шу ерга ёзинг ёки қўйинг…",
    quickResult: "Натижа",
    quickOpenFull: "Тўлиқ конвертор",
    notFoundEyebrow: "404 · Хато",
    notFoundTitle: "Саҳифа топилмади",
    notFoundText: "Ҳавола эскирган ёки манзил нотўғри ёзилган бўлиши мумкин. Конверторга қайтинг ёки қуйидаги мақолалардан бирини очинг.",
    notFoundHome: "Конверторга қайтиш",
    notFoundPopular: "Кўп ўқиладиган мақолалар",
    errorTitle: "Нимадир нотўғри кетди",
    errorText: "Саҳифани қайта юклаб кўринг. Киритган матнингиз браузерингизда сақланиб қолади.",
    errorRetry: "Қайта уриниш",
  },

  "ru": {
    metaTitle: "Перевод с кириллицы на латиницу узбекский — онлайн",
    metaDesc: "Бесплатный переводчик узбекского текста с кириллицы на латиницу и обратно. Мгновенно, без регистрации; Word (.docx) и .txt с сохранением форматирования.",
    logoSub: "kirillotin.uz",
    navAbout: "О сервисе",
    navFeatures: "Возможности",
    navHowItWorks: "Как это работает?",
    navFaq: "Вопросы",
    navBlog: "Блог",
    navTools: "Инструменты",
    navContact: "Контакты",
    navDonate: "Донат",
    contactTooltip: "Связаться с разработчиком",
    themeToggleDark: "Перейти на тёмную тему",
    themeToggleLight: "Перейти на светлую тему",

    heroBadge: "✨ 100% Бесплатно, Быстро и Конфиденциально",
    heroTitlePre: "Узбекская кириллица в латиницу и обратно",
    heroTitleHighlight: "",
    heroTitlePost: "",
    heroSubtitle: "Введите или вставьте текст, результат появится сразу.",

    uploaderTitle: "Загрузка документов",
    uploaderDropzone: "Выберите файл или перетащите его сюда (.txt, .docx · макс 5МБ)",
    uploaderProcessing: "Загрузка файла...",
    uploaderConverting: "Идет конвертация...",
    uploaderReady: "Готово",
    uploaderDownload: "Скачать результат",
    uploaderRemove: "Удалить файл",
    uploaderErrFormat: "Поддерживаются только файлы .txt или .docx",
    uploaderErrSize: "Размер файла не должен превышать 5МБ",
    uploaderErrEmpty: "Файл пуст или поврежден",
    uploaderErrUnknown: "Неизвестный формат файла",
    uploaderErrRead: "Ошибка при чтении файла",
    uploaderBadge: "DOCX & TXT",

    panelInputHeader: "Ввод текста",
    panelInputClear: "Очистить",
    panelInputPlaceholder: "Введите или вставьте текст",
    panelOutputHeader: "Результат",
    panelOutputCopy: "Копировать",
    panelOutputCopied: "Скопировано!",
    shareTelegram: "Поделиться в Telegram",
    shareText: "Бесплатный перевод узбекского текста и Word-файлов с кириллицы на латиницу",
    panelOutputDownload: "Скачать",
    panelOutputPlaceholder: "Здесь появится результат",
    panelCharCount: "знаков",
    panelWordCount: "слов",
    panelPasteShortcut: "Ctrl + V — вставить текст",
    panelPasteAction: "Вставить",
    panelAutoNotice: "Результат генерируется автоматически при вводе текста.",
    panelDownloadTxt: "Текстовый файл (.txt)",
    panelDownloadDocx: "Документ Word (.docx)",
    panelQuickClear: "Очистить",

    scriptCyrillic: "Кириллица",
    scriptLatinOld: "Латиница",
    scriptLatinNew: "Новая латиница",
    scriptAuto: "Автоопределение",
    scriptSwap: "Поменять",
    scriptOldBadge: "Oʻ, Gʻ, Sh, Ch",
    scriptNewBadge: "Ö, Ğ, Ş, Ç",
    scriptFromLabel: "Исходная:",
    scriptToLabel: "Целевая:",

    howItWorksEyebrow: "Инструкция",
    howItWorksTitle: "Как пользоваться",
    howItWorksSubtitle: "Переводите узбекские тексты за три простых и понятных шага",
    step1Title: "Введите или вставьте текст",
    step1Desc: "Можно загрузить и файл Word.",
    step2Title: "Результат появится сразу",
    step2Desc: "Сайт сам поймёт, кириллица это или латиница.",
    step3Title: "Скопируйте или скачайте",
    step3Desc: "Файл Word вернётся файлом Word.",

    featuresEyebrow: "Преимущества",
    featuresTitle: "Чем удобно",
    featuresSubtitle: "Kirilllotin.uz предлагает современные и удобные инструменты для работы с текстом",
    feat1Title: "Бесплатно",
    feat1Desc: "Без оплаты, регистрации и рекламы.",
    feat2Title: "Текст остаётся у вас",
    feat2Desc: "Ничего не отправляется в интернет. После первого открытия работает и без сети.",
    feat3Title: "Word не ломается",
    feat3Desc: "Таблицы, картинки и шрифты остаются на месте, меняются только буквы.",
    feat4Title: "Конвертация файлов Word",
    feat4Desc: "Перевод документов MS Word (.docx) и .txt с полным сохранением структуры, таблиц и стилей оформления.",
    feat5Title: "Копирование и выгрузка",
    feat5Desc: "Быстрое копирование в буфер обмена или экспорт текста в форматы .txt и .docx.",
    feat6Title: "100% Приватно и бесплатно",
    feat6Desc: "Все вычисления производятся исключительно в вашем браузере. Данные не передаются на сервер.",

    aboutEyebrow: "О проекте",
    aboutTitle: "Kirilllotin.uz — Платформа транслитерации",
    aboutDesc1: "Современный онлайн-инструмент для мгновенного перевода узбекских текстов между Кириллицей, старой и новой Латиницей. Все операции выполняются строго в браузере клиента.",
    aboutDesc2: "Полностью сохраняется форматирование, таблицы и структура файлов Microsoft Word (.docx).",
    featuresPrivacyEyebrow: "Приватность",
    featuresPrivacyTitle: "Текст не отправляется на сервер",
    featuresPrivacyDesc: "Конвертация выполняется на стороне клиента. Никакие данные не сохраняются.",
    featuresWordEyebrow: "Документы",
    featuresWordTitle: "Перевод файлов Word (.docx) со стилями",
    featuresWordDesc: "Загрузите файл MS Word (.docx), и конвертер сохранит все таблицы, цвета и стили текста.",
    featuresFootnote: "Бесплатно. Без регистрации. Без рекламы.",

    blogEyebrow: "Полезные статьи",
    blogTitle: "Статьи",
    blogSubtitle: "Правила правописания, различия алфавитов и руководства по работе с документами",
    blogViewAll: "Все статьи",
    blogReadTime: "мин. чтения",
    blogReadMore: "Читать далее",
    blogBackToHome: "На главную",
    blogAllPosts: "Все статьи",
    blogSearchPlaceholder: "Поиск статей...",
    blogCtaTitle: "Конвертируйте текст прямо сейчас",
    blogCtaSubtitle: "Бесплатный, быстрый и безопасный онлайн-конвертер.",
    blogCtaButton: "Перейти к конвертеру",
    blogRelatedTitle: "Похожие статьи",
    blogScriptToggle: "Письменность:",

    faqEyebrow: "Вопросы и ответы",
    faqTitle: "Вопросы",
    faqSubtitle: "Не нашли ответ? Напишите в Telegram.",
    faqQ1: "Как пользоваться?",
    faqA1: "Введите или вставьте текст слева. Перевод появится справа сразу. На телефоне результат появится ниже.",
    faqQ2: "Это платно?",
    faqA2: "Нет, бесплатно. Регистрация не нужна.",
    faqQ3: "Можно перевести файл Word?",
    faqA3: "Да. Нажмите «Загрузить файл» и выберите файл .docx. Таблицы, картинки и шрифты останутся на месте, поменяются только буквы.",
    faqQ4: "Где-то сохраняется мой текст?",
    faqA4: "Нет. Перевод выполняется на вашем телефоне или компьютере, текст не отправляется в интернет.",
    faqQ5: "Чем латиница отличается от новой латиницы?",
    faqA5: "Латиница — алфавит, который сейчас используют в школе и документах: Oʻ, Gʻ, Sh, Ch. Новая латиница — проект 2021 года с буквами Ö, Ğ, Ş, Ç. Чаще всего нужна обычная латиница.",
    faqQ6: "А если слово переведено неправильно?",
    faqA6: "Напишите в Telegram @Shohruz_Isroilov, я исправлю.",
    faqQ7: "Удобно ли пользоваться на телефоне?",
    faqA7: "Да, интерфейс оптимизирован для смартфонов и планшетов: на малых экранах панели конвертера перестраиваются вертикально.",
    faqQ8: "Что делать, если обнаружена ошибка в слове?",
    faqA8: "Напишите разработчику в Telegram (@Shohruz_Isroilov), и мы оперативно внесем исправления.",

    seoAlphabetEyebrow: "Алфавит",
    seoAlphabetTitle: "Кириллица и латиница",
    seoAlphabetDesc: "Как каждая кириллическая буква пишется латиницей, с примером.",
    seoThCyr: "Кириллица",
    seoThLat: "Латиница",
    seoThExCyr: "Пример (Кир.)",
    seoThExLat: "Пример (Лат.)",
    seoRulesEyebrow: "Правила",
    seoRulesTitle: "Правила узбекской письменности и транслитерации",
    seoHistoryEyebrow: "История",
    seoHistoryTitle: "История узбекского алфавита и реформ",

    modalDonateTitle: "Поддержка проекта",
    modalDonateDesc: "Сайт бесплатный и без рекламы. Если хотите помочь с оплатой сервера, можно перевести на эту карту.",
    modalDonateCopy: "Скопировать",
    modalDonateCopied: "Скопировано!",
    modalDonateCopiedToast: "Номер карты скопирован",
    modalDonateHolder: "Шохруз Исроилов",
    modalDonateButton: "Скопировать номер карты",
    modalDonateCardLabel: "Карта Humo",
    modalDonateCardHolderLabel: "Владелец карты",
    modalContactTitle: "Контакты",
    modalContactDesc: "Для предложений по сайту или сотрудничества в сфере веб/мобильной разработки:",
    modalContactLink: "Написать в Telegram",
    modalContactItServices: "IT-услуги",
    modalContactItDesc: "Заказ веб-сайтов, мобильных приложений или других IT-решений",
    modalContactSuggest: "Вопрос или идея",
    modalContactSuggestDesc: "Нашли неточность или хотите предложить улучшение?",
    modalClose: "Закрыть",

    footerDesc: "Бесплатный сайт для перевода узбекского текста и файлов Word с кириллицы на латиницу и обратно.",
    footerNavTitle: "Разделы",
    footerScriptsTitle: "Письменности",
    footerToolsTitle: "Файлы и сервисы",
    footerContactTitle: "Контакты",
    footerPrivacyNote: "Ваш текст никуда не отправляется.",
    footerAllRights: "Все права защищены.",

    toastNoTextToCopy: "Нет текста для копирования",
    toastCopied: "Текст скопирован в буфер",
    toastCopyError: "Ошибка при копировании",
    toastNoTextToDownload: "Нет текста для скачивания",
    toastCleared: "Текст очищен",
    toastUndo: "Отменить",
    toastFileLoaded: 'Файл "{name}" успешно загружен',
    toastFileLoadError: "Ошибка при загрузке файла",
    offlineToast: "Связь потеряна. Конвертер работает в офлайн-режиме.",
    onlineToast: "Интернет-соединение восстановлено.",
    pwaInstallTitle: "Установить приложение",
    pwaInstallDesc: "Установите конвертер на рабочий стол для быстрого доступа.",
    pwaInstallBtn: "Установить",
    pwaInstallDismiss: "Позже",
    pwaBadgeOffline: "Офлайн-режим",
    heroEyebrow: "Бесплатно · Без регистрации · Без рекламы",
    trustLocal: "Ваш текст никуда не отправляется",
    panelTrySample: "Попробовать на примере",
    panelUploadFile: "Загрузить файл",
    panelDropHere: "Отпустите файл здесь",
    panelDropHint: ".docx или .txt · до 5 МБ",
    panelSpecialChars: "Особые буквы",
    panelAutoTag: "авто",
    shortcutCopy: "копировать",
    shortcutClear: "очистить",
    specimenCaption: "Одно слово, два алфавита",
    navHome: "Главная",
    blogToc: "Содержание",
    blogShare: "Поделиться",
    blogLinkCopied: "Ссылка скопирована",
    blogNoResults: "По этому запросу статей не найдено.",
    blogClearSearch: "Сбросить поиск",
    blogPostsCount: "Статей: {n}",
    blogLatest: "Новая статья",
    blogPublished: "Опубликовано",
    quickTitle: "Быстрый конвертер",
    quickHint: "Введите текст кириллицей или латиницей — алфавит определится сам.",
    quickPlaceholder: "Введите или вставьте текст…",
    quickResult: "Результат",
    quickOpenFull: "Полный конвертер",
    notFoundEyebrow: "404 · Ошибка",
    notFoundTitle: "Страница не найдена",
    notFoundText: "Ссылка устарела или адрес набран с ошибкой. Вернитесь к конвертеру или откройте одну из статей ниже.",
    notFoundHome: "Вернуться к конвертеру",
    notFoundPopular: "Популярные статьи",
    errorTitle: "Что-то пошло не так",
    errorText: "Попробуйте перезагрузить страницу. Введённый текст сохранён в вашем браузере.",
    errorRetry: "Повторить",
  },

  "en": {
    metaTitle: "Uzbek Cyrillic to Latin Converter Online | Kirillotin.uz",
    metaDesc: "Free Uzbek Cyrillic to Latin transliteration tool. Convert text, .txt, and .docx files between Cyrillic and Latin scripts.",
    logoSub: "kirillotin.uz",
    navAbout: "About",
    navFeatures: "Features",
    navHowItWorks: "How It Works",
    navFaq: "FAQ",
    navBlog: "Blog",
    navTools: "Tools",
    navContact: "Contact",
    navDonate: "Donate",
    contactTooltip: "Contact developer",
    themeToggleDark: "Switch to dark mode",
    themeToggleLight: "Switch to light mode",

    heroBadge: "✨ 100% Free, Instant & Private Transliteration",
    heroTitlePre: "Uzbek Cyrillic to Latin and back",
    heroTitleHighlight: "",
    heroTitlePost: "",
    heroSubtitle: "Type or paste text and the result appears right away.",

    uploaderTitle: "Upload document",
    uploaderDropzone: "Select or drag & drop a file here (.txt, .docx · max 5MB)",
    uploaderProcessing: "Uploading file...",
    uploaderConverting: "Converting file...",
    uploaderReady: "Ready",
    uploaderDownload: "Download result",
    uploaderRemove: "Remove file",
    uploaderErrFormat: "Only .txt and .docx files are supported",
    uploaderErrSize: "File size must not exceed 5MB",
    uploaderErrEmpty: "File is empty or unreadable",
    uploaderErrUnknown: "Unknown file type",
    uploaderErrRead: "An error occurred while reading the file",
    uploaderBadge: "DOCX & TXT",

    panelInputHeader: "Input text",
    panelInputClear: "Clear",
    panelInputPlaceholder: "Type or paste your text here",
    panelOutputHeader: "Result",
    panelOutputCopy: "Copy",
    panelOutputCopied: "Copied!",
    shareTelegram: "Share on Telegram",
    shareText: "Free Uzbek Cyrillic ↔ Latin converter for text and Word files",
    panelOutputDownload: "Download",
    panelOutputPlaceholder: "The result appears here",
    panelCharCount: "chars",
    panelWordCount: "words",
    panelPasteShortcut: "Ctrl + V — paste text",
    panelPasteAction: "Paste",
    panelAutoNotice: "Result is generated in real-time as you type.",
    panelDownloadTxt: "Text file (.txt)",
    panelDownloadDocx: "Word document (.docx)",
    panelQuickClear: "Clear",

    scriptCyrillic: "Cyrillic",
    scriptLatinOld: "Latin",
    scriptLatinNew: "New Latin",
    scriptAuto: "Auto detect",
    scriptSwap: "Swap",
    scriptOldBadge: "Oʻ, Gʻ, Sh, Ch",
    scriptNewBadge: "Ö, Ğ, Ş, Ç",
    scriptFromLabel: "Source script:",
    scriptToLabel: "Target script:",

    howItWorksEyebrow: "Guide",
    howItWorksTitle: "How to use it",
    howItWorksSubtitle: "Transliterate your documents in three simple and intuitive steps",
    step1Title: "Type or paste your text",
    step1Desc: "You can upload a Word file too.",
    step2Title: "The result appears right away",
    step2Desc: "The site works out on its own whether the text is Cyrillic or Latin.",
    step3Title: "Copy or download",
    step3Desc: "A Word file comes back as a Word file.",

    featuresEyebrow: "Capabilities",
    featuresTitle: "Why it is handy",
    featuresSubtitle: "Built for speed, accuracy, and convenience across all Uzbek writing standards",
    feat1Title: "Free",
    feat1Desc: "No payment, no sign-up, no ads.",
    feat2Title: "Your text stays with you",
    feat2Desc: "Nothing is sent to the internet. After the first visit it works offline too.",
    feat3Title: "Word files stay intact",
    feat3Desc: "Tables, pictures and fonts stay where they were. Only the letters change.",
    feat4Title: "Document Conversion",
    feat4Desc: "Convert MS Word (.docx) and .txt files while keeping all tables, styles, and formatting intact.",
    feat5Title: "Copy & Export",
    feat5Desc: "One-click clipboard copy and seamless download options for both text and Word documents.",
    feat6Title: "100% Private & Free",
    feat6Desc: "No signup, no tracking, and no ads. All operations run strictly inside your web browser.",

    aboutEyebrow: "About",
    aboutTitle: "Kirilllotin.uz — Uzbek Transliteration Platform",
    aboutDesc1: "A modern, high-performance platform created to convert Uzbek text across Cyrillic, Traditional Latin, and New Latin scripts.",
    aboutDesc2: "All conversions run client-side in your browser, maintaining full privacy and preserving Word (.docx) formatting.",
    featuresPrivacyEyebrow: "Privacy",
    featuresPrivacyTitle: "Your text never leaves your device",
    featuresPrivacyDesc: "All conversions run strictly in your web browser. Neither we nor third parties have access to your data.",
    featuresWordEyebrow: "Documents",
    featuresWordTitle: "Word (.docx) conversion with formatting",
    featuresWordDesc: "Upload your Word documents. The tool converts text while preserving fonts, tables, and colors.",
    featuresFootnote: "Free. No signup. No ads.",

    blogEyebrow: "Articles",
    blogTitle: "Articles",
    blogSubtitle: "Guides on alphabet reforms, spelling rules, and document workflows",
    blogViewAll: "All articles",
    blogReadTime: "min read",
    blogReadMore: "Read more",
    blogBackToHome: "Back to home",
    blogAllPosts: "All articles",
    blogSearchPlaceholder: "Search articles...",
    blogCtaTitle: "Convert text or document now",
    blogCtaSubtitle: "Free, fast, and privacy-preserving online transliteration platform.",
    blogCtaButton: "Go to converter",
    blogRelatedTitle: "Related articles",
    blogScriptToggle: "Writing system:",

    faqEyebrow: "FAQ",
    faqTitle: "Questions",
    faqSubtitle: "Can't find an answer? Write on Telegram.",
    faqQ1: "How do I use it?",
    faqA1: "Type or paste text on the left. The converted text appears on the right straight away. On a phone it appears below.",
    faqQ2: "Is it free?",
    faqA2: "Yes. No sign-up needed either.",
    faqQ3: "Can it convert a Word file?",
    faqA3: "Yes. Press “Upload file” and choose a .docx file. Tables, pictures and fonts stay where they were. Only the letters change.",
    faqQ4: "Is my text stored anywhere?",
    faqA4: "No. The conversion runs on your own phone or computer and the text is not sent to the internet.",
    faqQ5: "What is the difference between Latin and New Latin?",
    faqA5: "Latin is the alphabet used in schools and documents today: Oʻ, Gʻ, Sh, Ch. New Latin is a 2021 draft with Ö, Ğ, Ş, Ç. Most people need plain Latin.",
    faqQ6: "What if a word comes out wrong?",
    faqA6: "Write to @Shohruz_Isroilov on Telegram and I will fix it.",
    faqQ7: "Does it work well on mobile devices?",
    faqA7: "Yes, the interface is fully responsive, shifting into an ergonomic vertical layout for single-handed mobile use.",
    faqQ8: "What if I find a conversion mistake?",
    faqA8: "Reach out to the developer via Telegram (@Shohruz_Isroilov) and we will gladly review and update the rules.",

    seoAlphabetEyebrow: "Alphabet",
    seoAlphabetTitle: "Cyrillic and Latin letters",
    seoAlphabetDesc: "How each Cyrillic letter is written in Latin, with an example.",
    seoThCyr: "Cyrillic",
    seoThLat: "Latin",
    seoThExCyr: "Example (Cyr.)",
    seoThExLat: "Example (Lat.)",
    seoRulesEyebrow: "Rules",
    seoRulesTitle: "Uzbek Latin and Cyrillic Spelling Rules",
    seoHistoryEyebrow: "History",
    seoHistoryTitle: "History of Uzbek Cyrillic to Latin Transition",

    modalDonateTitle: "Support the Project",
    modalDonateDesc: "The site is free and has no ads. If you would like to help with server costs, you can send money to this card.",
    modalDonateCopy: "Copy",
    modalDonateCopied: "Copied!",
    modalDonateCopiedToast: "Card number copied",
    modalDonateHolder: "Shohruz Isroilov",
    modalDonateButton: "Copy card number",
    modalDonateCardLabel: "Humo card number",
    modalDonateCardHolderLabel: "Cardholder",
    modalContactTitle: "Contact",
    modalContactDesc: "For inquiries, suggestions, or software development collaboration:",
    modalContactLink: "Message on Telegram",
    modalContactItServices: "IT Services",
    modalContactItDesc: "Custom web development, mobile apps, or enterprise solutions",
    modalContactSuggest: "Feedback & Bug Reports",
    modalContactSuggestDesc: "Found an issue or want to suggest a new feature?",
    modalClose: "Close",

    footerDesc: "A free site that converts Uzbek text and Word files from Cyrillic to Latin and back.",
    footerNavTitle: "Navigation",
    footerScriptsTitle: "Writing Systems",
    footerToolsTitle: "Files & Tools",
    footerContactTitle: "Connect",
    footerPrivacyNote: "Your text is never sent anywhere.",
    footerAllRights: "All rights reserved.",

    toastNoTextToCopy: "No text to copy",
    toastCopied: "Copied to clipboard",
    toastCopyError: "Failed to copy text",
    toastNoTextToDownload: "No text to download",
    toastCleared: "Text cleared",
    toastUndo: "Undo",
    toastFileLoaded: '"{name}" loaded successfully',
    toastFileLoadError: "Error loading file",
    offlineToast: "Internet connection lost. Converter running in offline mode.",
    onlineToast: "Internet connection restored.",
    pwaInstallTitle: "Install Application",
    pwaInstallDesc: "Install Cyrillic ↔ Latin Converter for fast offline use.",
    pwaInstallBtn: "Install App",
    pwaInstallDismiss: "Later",
    pwaBadgeOffline: "Offline mode",
    heroEyebrow: "Free · No sign-up · No ads",
    trustLocal: "Your text is never sent anywhere",
    panelTrySample: "Try an example",
    panelUploadFile: "Upload file",
    panelDropHere: "Drop the file here",
    panelDropHint: ".docx or .txt · up to 5 MB",
    panelSpecialChars: "Special letters",
    panelAutoTag: "auto",
    shortcutCopy: "copy",
    shortcutClear: "clear",
    specimenCaption: "One word, two alphabets",
    navHome: "Home",
    blogToc: "Contents",
    blogShare: "Share",
    blogLinkCopied: "Link copied",
    blogNoResults: "No articles match this search.",
    blogClearSearch: "Clear search",
    blogPostsCount: "{n} articles",
    blogLatest: "Latest",
    blogPublished: "Published",
    quickTitle: "Quick converter",
    quickHint: "Type Cyrillic or Latin text — the script is detected automatically.",
    quickPlaceholder: "Type or paste text…",
    quickResult: "Result",
    quickOpenFull: "Full converter",
    notFoundEyebrow: "404 · Error",
    notFoundTitle: "Page not found",
    notFoundText: "The link may be outdated or the address mistyped. Go back to the converter or open one of the articles below.",
    notFoundHome: "Back to the converter",
    notFoundPopular: "Popular articles",
    errorTitle: "Something went wrong",
    errorText: "Try reloading the page. Your text is kept in your browser.",
    errorRetry: "Try again",
  },
};
