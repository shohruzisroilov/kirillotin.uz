export type Locale = "uz-cyr" | "uz-lat" | "ru" | "en";

export interface TranslationDict {
  metaTitle: string;
  metaDesc: string;
  navBlog: string;
  navFaq: string;
  navTools: string;
  navDonate: string;
  themeToggleDark: string;
  themeToggleLight: string;
  
  // Hero
  heroTitlePre: string;

  // Uploader
  uploaderErrFormat: string;
  uploaderErrOld: string;
  uploaderErrPdf: string;
  uploaderErrSize: string;
  uploaderErrEmpty: string;
  uploaderErrRead: string;

  // Converter Panels
  panelInputHeader: string;
  panelInputPlaceholder: string;
  panelOutputHeader: string;
  panelOutputCopy: string;
  panelOutputCopied: string;
  panelOutputDownload: string;
  panelOutputPlaceholder: string;
  panelPasteShortcut: string;
  panelPasteTouch: string;
  panelPasteEmpty: string;
  panelPasteAction: string;
  panelQuickClear: string;

  // Scripts
  scriptCyrillic: string;
  scriptLatinOld: string;
  scriptLatinNew: string;
  /** For the tabs where the full name does not fit. */
  scriptLatinNewShort: string;
  scriptFromLabel: string;
  scriptToLabel: string;
  directionSwap: string;

  // How It Works

  // Features

  // About & Legacy

  // Blog Section on Home & Pages
  blogTitle: string;
  blogSubtitle: string;
  blogViewAll: string;
  blogUpdated: string;
  blogAllPosts: string;
  blogSearchPlaceholder: string;
  blogRelatedTitle: string;
  blogScriptToggle: string;

  // FAQ
  faqTitle: string;
  faqAll: string;
  faqQ0: string;
  faqA0: string;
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

  // SEO Content Table

  // Modals
  modalDonateTitle: string;
  modalDonateDesc: string;
  modalDonateCopy: string;
  modalDonateCopied: string;
  modalDonateCopiedToast: string;
  modalDonateButton: string;
  modalDonateCardLabel: string;
  modalDonateCardHolderLabel: string;
  modalClose: string;

  // Footer
  footerAbout: string;
  footerRights: string;
  footerPrivacy: string;

  // Toasts & PWA
  toastNoTextToCopy: string;
  toastCopied: string;
  toastCopyError: string;
  toastCleared: string;
  toastReplaced: string;
  toastUndo: string;
  toastFileLoadError: string;
  offlineToast: string;
  onlineToast: string;
  pwaInstallTitle: string;
  pwaInstallBtn: string;
  pwaInstalled: string;
  pwaInstallDismiss: string;
  pwaBadgeOffline: string;

  // Redesign
  panelUploadFile: string;
  fileTitle: string;
  fileSaved: string;
  /** {script} is replaced with the script's name. */
  fileConvert: string;
  fileConverting: string;
  fileReady: string;
  fileOther: string;
  fileRemove: string;
  fileAgain: string;
  donateNudge: string;
  panelDropHere: string;
  fileDragHint: string;
  panelDropHint: string;
  navHome: string;
  blogShare: string;
  shareTitle: string;
  shareDesc: string;
  shareTooLong: string;
  shareLinkLabel: string;
  shareCopyLink: string;
  shareBroken: string;
  blogLinkCopied: string;
  blogNoResults: string;
  blogClearSearch: string;
  quickTitle: string;
  quickHint: string;
  quickPlaceholder: string;
  quickResult: string;
  quickOpenFull: string;
  notFoundTitle: string;
  notFoundText: string;
  notFoundHome: string;
  notFoundPopular: string;
  errorTitle: string;
  errorText: string;
  errorRetry: string;
  textTitle: string;
  fileTitleWord: string;
  fileTitleExcel: string;
  fileHintWord: string;
  fileHintExcel: string;
  filePrivate: string;
  toolsAll: string;
  blogGroupSpelling: string;
  blogGroupNew: string;
  blogGroupFiles: string;
  blogContents: string;
  faqAskTitle: string;
  faqAskText: string;
  faqAskButton: string;
}

export const translations: Record<Locale, TranslationDict> = {
  "uz-lat": {
    metaTitle: "Kiril lotin — kirildan lotinga, lotindan kirilga: Word, Excel",
    metaDesc: "Kiril lotin (krill lotin) tarjimon: matn, Word, Excel va PowerPoint fayllarni bir zumda bepul o'giring. Кирилдан лотинга ва лотиндан кирилга, рўйхатсиз.",
    navBlog: "Maqolalar",
    navFaq: "Savol-javoblar",
    navTools: "Imkoniyatlar",
    navDonate: "Minnatdorchilik",
    themeToggleDark: "Qorongʻi koʻrinish",
    themeToggleLight: "Yorugʻ koʻrinish",

    heroTitlePre: "Kirildan lotinga va lotindan kirilga",

    uploaderErrFormat: "Bu fayl toʻgʻri kelmaydi. Word (.docx), Excel (.xlsx), PowerPoint (.pptx) yoki .txt faylni tanlang.",
    uploaderErrOld: "Fayl eski turda. Uni oʻz dasturida oching, «Boshqa nom bilan saqlash» orqali .docx, .xlsx yoki .pptx qilib saqlang va shu yerga yuklang.",
    uploaderErrPdf: "PDF fayl toʻgʻridan-toʻgʻri oʻgirilmaydi. Uni Word dasturida oching, .docx qilib saqlang va shu yerga yuklang.",
    uploaderErrSize: "Fayl juda katta. 10 MB dan kichik fayl tanlang.",
    uploaderErrEmpty: "Bu faylda matn topilmadi. Boshqa faylni tanlang.",
    uploaderErrRead: "Faylni ochib boʻlmadi. Uni oʻz dasturida ochib, qayta saqlang va yana yuklang.",

    panelInputHeader: "Oʻgirish",
    panelInputPlaceholder: "Matnni shu yerga yozing yoki nusxasini qoʻying",
    panelOutputHeader: "Oʻgirilgan matn",
    panelOutputCopy: "Nusxa olish",
    panelOutputCopied: "Nusxa olindi",
    panelOutputDownload: "Yuklab olish",
    panelOutputPlaceholder: "Oʻgirilgan matn shu yerda chiqadi",
    panelPasteShortcut: "Matnni qoʻyish uchun Ctrl va V tugmalarini birga bosing",
    panelPasteTouch: "Yozish joyini bosib turing, keyin chiqqan menyudan qoʻyishni tanlang",
    panelPasteEmpty: "Nusxa olingan matn yoʻq. Avval matndan nusxa oling.",
    panelPasteAction: "Nusxani qoʻyish",
    panelQuickClear: "Oʻchirish",

    scriptCyrillic: "Kirill",
    scriptLatinOld: "Lotin",
    scriptLatinNew: "Yangi lotin",
    scriptLatinNewShort: "Yangi lotin",
    scriptFromLabel: "Hozir qaysi harflarda:",
    scriptToLabel: "Qaysi harflarga oʻgirilsin:",
    directionSwap: "Oʻrnini almashtirish",


    blogTitle: "Maqolalar",
    blogSubtitle: "Kirill va lotinda toʻgʻri yozish haqida yozib boraman.",
    blogViewAll: "Hamma maqolalar",
    blogUpdated: "Yangilandi:",
    blogAllPosts: "Hamma maqolalar",
    blogSearchPlaceholder: "Maqola qidirish",
    blogRelatedTitle: "Yana oʻqing",
    blogScriptToggle: "Qaysi harflarda oʻqiysiz:",

    faqTitle: "Savol-javoblar",
    faqAll: "Hamma savollar",
    faqQ0: "Kirillotin.uz nima?",
    faqA0: "Kirilldagi matnni lotinga, lotindagisini kirillga oʻgirib beradigan sayt. Yangi lotinga (Ö, Ğ, Ş, Ç) ham oʻgiradi. Word, Excel va PowerPoint fayl tashlasangiz ham boʻladi. Men Shohruz Isroilovman, saytni oʻzim yasaganman.",
    faqQ1: "Bu saytdan qanday foydalanaman?",
    faqA1: "Matnni yozing yoki nusxasini qoʻying, boʻldi. Oʻgirilgani kompyuterda oʻng tomonda, telefonda pastda chiqadi. Keyin «Nusxa olish» tugmasini bosib, kerakli joyga qoʻyasiz.",
    faqQ2: "Pul toʻlash kerakmi?",
    faqA2: "Yoʻq, tekin. Roʻyxatdan oʻtish ham yoʻq. Rahmat aytmoqchi boʻlsangiz, «Minnatdorchilik» tugmasi bor, lekin bu shart emas.",
    faqQ3: "Word va Excel fayllarni oʻgirsa boʻladimi?",
    faqA3: "Ha, PowerPoint va TXT ham boʻladi. «Fayl yuklash» tugmasini bosib, faylni tanlang. Keyin «Oʻgirish» va «Yuklab olish» tugmalarini bosing. Jadval, formula va rasmlar joyida qoladi, faqat harflar oʻzgaradi.",
    faqQ4: "Matnimni boshqalar koʻradimi?",
    faqA4: "Yoʻq, men ham koʻrmayman. Matn va fayl hech qayerga yuborilmaydi, telefon yoki kompyuteringizning oʻzida oʻgiriladi. Sahifani yopib ochsangiz ham yozganingiz turadi. Shuning uchun kompyuter birovniki boʻlsa, ketishdan oldin X tugmasi bilan oʻchirib qoʻying.",
    faqQ5: "Lotin bilan yangi lotinning farqi nima?",
    faqA5: "Hozirgi lotinda Oʻ, Gʻ, Sh, Ch deb yozamiz. Yangisida shular Ö, Ğ, Ş, Ç boʻladi. Yangi lotin 2027-yil 22-apreldan boshlanadi, ungacha hujjatlarni hozirgi lotinda yozavering.",
    faqQ6: "Kirill, kiril yoki krill: qaysi biri toʻgʻri?",
    faqA6: "Toʻgʻrisi kirill. Koʻpchilik «kiril» yoki «krill» deb ham yozadi, hammasi oʻsha bitta yozuv.",
    faqQ7: "Soʻz xato oʻgirilsa, nima qilaman?",
    faqA7: "Telegramda menga yozing: @Shohruz_Isroilov. Tuzatib qoʻyaman. Hujjat yoki muhim xat boʻlsa, yuborishdan oldin oʻzingiz ham bir oʻqib chiqing.",


    modalDonateTitle: "Minnatdorchilik",
    modalDonateDesc: "Sayt tekin, reklama ham yoʻq. Ishingizga yaragan boʻlsa va rahmat aytgingiz kelsa, mana karta. Qancha oʻtkazish oʻzingizga bogʻliq.",
    modalDonateCopy: "Nusxa olish",
    modalDonateCopied: "Nusxa olindi",
    modalDonateCopiedToast: "Karta raqamidan nusxa olindi",
    modalDonateButton: "Karta raqamidan nusxa olish",
    modalDonateCardLabel: "Karta raqami",
    modalDonateCardHolderLabel: "Karta egasi",
    modalClose: "Yopish",

    footerAbout: "Loyiha haqida",
    footerRights: "Barcha huquqlar himoyalangan.",
    footerPrivacy: "Maxfiylik",

    toastNoTextToCopy: "Avval matn yozing",
    toastCopied: "Nusxa olindi. Endi kerakli joyga qoʻying.",
    toastCopyError: "Nusxa olinmadi. Matnni belgilab, oʻzingiz nusxa oling.",
    toastCleared: "Matn oʻchirildi",
    toastReplaced: "Eski matn oʻrniga yangisi qoʻyildi",
    toastUndo: "Qaytarish",
    toastFileLoadError: "Faylni oʻgirib boʻlmadi. Qayta urinib koʻring yoki boshqa fayl tanlang.",
    offlineToast: "Internet uzildi, lekin sayt ishlayveradi.",
    onlineToast: "Internet yana ulandi.",
    pwaInstallTitle: "Saytni telefon yoki kompyuterga oʻrnating",
    pwaInstallBtn: "Oʻrnatish",
    pwaInstalled: "Oʻrnatildi",
    pwaInstallDismiss: "Keyinroq",
    pwaBadgeOffline: "Internet yoʻq",
    panelUploadFile: "Fayl yuklash",
    fileTitle: "Fayl alifbosini oʻgirish",
    fileSaved: "Fayl yuklab olindi",
    fileConvert: "Oʻgirish",
    fileConverting: "Oʻgirilmoqda...",
    fileReady: "Fayl tayyor",
    fileOther: "Boshqa fayl tanlash",
    fileRemove: "Faylni olib tashlash",
    fileAgain: "Qayta yuklab olish",
    donateNudge: "Sayt sizga yordam berdimi?",
    panelDropHere: "Faylni shu yerga tashlang",
    fileDragHint: "yoki faylni shu yerga torting",
    panelDropHint: "Word, Excel, PowerPoint yoki TXT, 10 MB gacha",
    navHome: "Bosh sahifa",
    blogShare: "Yuborish",
    shareTitle: "Matnni yuborish",
    shareDesc: "Havoladan nusxa oling va kerakli odamga yuboring. Havolani ochgan odam shu matnni koʻradi.",
    shareTooLong: "Matn uzun, havolaga sigʻmaydi. Matnning oʻzidan nusxa olib yuboring.",
    shareLinkLabel: "Havola",
    shareCopyLink: "Havoladan nusxa olish",
    shareBroken: "Havola toʻliq emas. Uni qaytadan yuborishlarini soʻrang.",
    blogLinkCopied: "Havoladan nusxa olindi",
    blogNoResults: "Bunday maqola topilmadi. Boshqa soʻz bilan qidiring.",
    blogClearSearch: "Hammasini koʻrsatish",
    quickTitle: "Shu yerda oʻgirib koʻring",
    quickHint: "Kirill yoki lotinda yozing, sayt oʻzi oʻgiradi.",
    quickPlaceholder: "Matnni shu yerga yozing yoki nusxasini qoʻying",
    quickResult: "Oʻgirilgan matn shu yerda chiqadi",
    quickOpenFull: "Katta oynada ochish",
    notFoundTitle: "Bunday sahifa yoʻq",
    notFoundText: "Manzil xato yozilgan yoki sahifa olib tashlangan.",
    notFoundHome: "Bosh sahifaga oʻtish",
    notFoundPopular: "Koʻp oʻqiladigan maqolalar",
    errorTitle: "Sahifa ochilmadi",
    errorText: "Quyidagi tugmani bosing. Yozgan matningiz yoʻqolmaydi.",
    errorRetry: "Qayta ochish",
    textTitle: "Matnni oʻgirish",
    fileTitleWord: "Word faylni tanlang",
    fileTitleExcel: "Excel faylni tanlang",
    fileHintWord: ".docx fayl, 10 MB gacha",
    fileHintExcel: ".xlsx fayl, 10 MB gacha",
    filePrivate: "Fayl hech qayerga yuborilmaydi",
    toolsAll: "Hammasini koʻrish",
    blogGroupSpelling: "Toʻgʻri yozish",
    blogGroupNew: "Yangi alifbo",
    blogGroupFiles: "Fayl va klaviatura",
    blogContents: "Maqolada",
    faqAskTitle: "Savolingiz qoldimi?",
    faqAskText: "Telegramda yozing, oʻzim javob beraman.",
    faqAskButton: "Telegramda yozish",
  },

  "uz-cyr": {
    metaTitle: "Кирил лотин — кирилдан лотинга, лотиндан кирилга: Word, Excel",
    metaDesc: "Кирил лотин (крил лотин) таржимон: матн, Word, Excel ва PowerPoint файлларни бир зумда бепул ўгиринг. Kirildan lotinga va lotindan kirilga.",
    navBlog: "Мақолалар",
    navFaq: "Савол-жавоблар",
    navTools: "Имкониятлар",
    navDonate: "Миннатдорчилик",
    themeToggleDark: "Қоронғи кўриниш",
    themeToggleLight: "Ёруғ кўриниш",

    heroTitlePre: "Кирилдан лотинга ва лотиндан кирилга",

    uploaderErrFormat: "Бу файл тўғри келмайди. Word (.docx), Excel (.xlsx), PowerPoint (.pptx) ёки .txt файлни танланг.",
    uploaderErrOld: "Файл эски турда. Уни ўз дастурида очинг, «Бошқа ном билан сақлаш» орқали .docx, .xlsx ёки .pptx қилиб сақланг ва шу ерга юкланг.",
    uploaderErrPdf: "PDF файл тўғридан-тўғри ўгирилмайди. Уни Word дастурида очинг, .docx қилиб сақланг ва шу ерга юкланг.",
    uploaderErrSize: "Файл жуда катта. 10 MB дан кичик файл танланг.",
    uploaderErrEmpty: "Бу файлда матн топилмади. Бошқа файлни танланг.",
    uploaderErrRead: "Файлни очиб бўлмади. Уни ўз дастурида очиб, қайта сақланг ва яна юкланг.",

    panelInputHeader: "Ўгириш",
    panelInputPlaceholder: "Матнни шу ерга ёзинг ёки нусхасини қўйинг",
    panelOutputHeader: "Ўгирилган матн",
    panelOutputCopy: "Нусха олиш",
    panelOutputCopied: "Нусха олинди",
    panelOutputDownload: "Юклаб олиш",
    panelOutputPlaceholder: "Ўгирилган матн шу ерда чиқади",
    panelPasteShortcut: "Матнни қўйиш учун Ctrl ва V тугмаларини бирга босинг",
    panelPasteTouch: "Ёзиш жойини босиб туринг, кейин чиққан менюдан қўйишни танланг",
    panelPasteEmpty: "Нусха олинган матн йўқ. Аввал матндан нусха олинг.",
    panelPasteAction: "Нусхани қўйиш",
    panelQuickClear: "Ўчириш",

    scriptCyrillic: "Кирилл",
    scriptLatinOld: "Лотин",
    scriptLatinNew: "Янги лотин",
    scriptLatinNewShort: "Янги лотин",
    scriptFromLabel: "Ҳозир қайси ҳарфларда:",
    scriptToLabel: "Қайси ҳарфларга ўгирилсин:",
    directionSwap: "Ўрнини алмаштириш",


    blogTitle: "Мақолалар",
    blogSubtitle: "Кирилл ва лотинда тўғри ёзиш ҳақида ёзиб бораман.",
    blogViewAll: "Ҳамма мақолалар",
    blogUpdated: "Янгиланди:",
    blogAllPosts: "Ҳамма мақолалар",
    blogSearchPlaceholder: "Мақола қидириш",
    blogRelatedTitle: "Яна ўқинг",
    blogScriptToggle: "Қайси ҳарфларда ўқийсиз:",

    faqTitle: "Савол-жавоблар",
    faqAll: "Ҳамма саволлар",
    faqQ0: "Kirillotin.uz нима?",
    faqA0: "Кириллдаги матнни лотинга, лотиндагисини кириллга ўгириб берадиган сайт. Янги лотинга (Ö, Ğ, Ş, Ç) ҳам ўгиради. Word, Excel ва PowerPoint файл ташласангиз ҳам бўлади. Мен Шоҳруз Исроиловман, сайтни ўзим ясаганман.",
    faqQ1: "Бу сайтдан қандай фойдаланаман?",
    faqA1: "Матнни ёзинг ёки нусхасини қўйинг, бўлди. Ўгирилгани компьютерда ўнг томонда, телефонда пастда чиқади. Кейин «Нусха олиш» тугмасини босиб, керакли жойга қўясиз.",
    faqQ2: "Пул тўлаш керакми?",
    faqA2: "Йўқ, текин. Рўйхатдан ўтиш ҳам йўқ. Раҳмат айтмоқчи бўлсангиз, «Миннатдорчилик» тугмаси бор, лекин бу шарт эмас.",
    faqQ3: "Word ва Excel файлларни ўгирса бўладими?",
    faqA3: "Ҳа, PowerPoint ва TXT ҳам бўлади. «Файл юклаш» тугмасини босиб, файлни танланг. Кейин «Ўгириш» ва «Юклаб олиш» тугмаларини босинг. Жадвал, формула ва расмлар жойида қолади, фақат ҳарфлар ўзгаради.",
    faqQ4: "Матнимни бошқалар кўрадими?",
    faqA4: "Йўқ, мен ҳам кўрмайман. Матн ва файл ҳеч қаерга юборилмайди, телефон ёки компьютерингизнинг ўзида ўгирилади. Саҳифани ёпиб очсангиз ҳам ёзганингиз туради. Шунинг учун компьютер бировники бўлса, кетишдан олдин X тугмаси билан ўчириб қўйинг.",
    faqQ5: "Лотин билан янги лотиннинг фарқи нима?",
    faqA5: "Ҳозирги лотинда Oʻ, Gʻ, Sh, Ch деб ёзамиз. Янгисида шулар Ö, Ğ, Ş, Ç бўлади. Янги лотин 2027 йил 22 апрелдан бошланади, унгача ҳужжатларни ҳозирги лотинда ёзаверинг.",
    faqQ6: "Кирилл, кирил ёки крилл: қайси бири тўғри?",
    faqA6: "Тўғриси кирилл. Кўпчилик «кирил» ёки «крилл» деб ҳам ёзади, ҳаммаси ўша битта ёзув.",
    faqQ7: "Сўз хато ўгирилса, нима қиламан?",
    faqA7: "Телеграмда менга ёзинг: @Shohruz_Isroilov. Тузатиб қўяман. Ҳужжат ёки муҳим хат бўлса, юборишдан олдин ўзингиз ҳам бир ўқиб чиқинг.",


    modalDonateTitle: "Миннатдорчилик",
    modalDonateDesc: "Сайт текин, реклама ҳам йўқ. Ишингизга яраган бўлса ва раҳмат айтгингиз келса, мана карта. Қанча ўтказиш ўзингизга боғлиқ.",
    modalDonateCopy: "Нусха олиш",
    modalDonateCopied: "Нусха олинди",
    modalDonateCopiedToast: "Карта рақамидан нусха олинди",
    modalDonateButton: "Карта рақамидан нусха олиш",
    modalDonateCardLabel: "Карта рақами",
    modalDonateCardHolderLabel: "Карта эгаси",
    modalClose: "Ёпиш",

    footerAbout: "Лойиҳа ҳақида",
    footerRights: "Барча ҳуқуқлар ҳимояланган.",
    footerPrivacy: "Махфийлик",

    toastNoTextToCopy: "Аввал матн ёзинг",
    toastCopied: "Нусха олинди. Энди керакли жойга қўйинг.",
    toastCopyError: "Нусха олинмади. Матнни белгилаб, ўзингиз нусха олинг.",
    toastCleared: "Матн ўчирилди",
    toastReplaced: "Эски матн ўрнига янгиси қўйилди",
    toastUndo: "Қайтариш",
    toastFileLoadError: "Файлни ўгириб бўлмади. Қайта уриниб кўринг ёки бошқа файл танланг.",
    offlineToast: "Интернет узилди, лекин сайт ишлайверади.",
    onlineToast: "Интернет яна уланди.",
    pwaInstallTitle: "Сайтни телефон ёки компьютерга ўрнатинг",
    pwaInstallBtn: "Ўрнатиш",
    pwaInstalled: "Ўрнатилди",
    pwaInstallDismiss: "Кейинроқ",
    pwaBadgeOffline: "Интернет йўқ",
    panelUploadFile: "Файл юклаш",
    fileTitle: "Файл алифбосини ўгириш",
    fileSaved: "Файл юклаб олинди",
    fileConvert: "Ўгириш",
    fileConverting: "Ўгирилмоқда...",
    fileReady: "Файл тайёр",
    fileOther: "Бошқа файл танлаш",
    fileRemove: "Файлни олиб ташлаш",
    fileAgain: "Қайта юклаб олиш",
    donateNudge: "Сайт сизга ёрдам бердими?",
    panelDropHere: "Файлни шу ерга ташланг",
    fileDragHint: "ёки файлни шу ерга тортинг",
    panelDropHint: "Word, Excel, PowerPoint ёки TXT, 10 MB гача",
    navHome: "Бош саҳифа",
    blogShare: "Юбориш",
    shareTitle: "Матнни юбориш",
    shareDesc: "Ҳаволадан нусха олинг ва керакли одамга юборинг. Ҳаволани очган одам шу матнни кўради.",
    shareTooLong: "Матн узун, ҳаволага сиғмайди. Матннинг ўзидан нусха олиб юборинг.",
    shareLinkLabel: "Ҳавола",
    shareCopyLink: "Ҳаволадан нусха олиш",
    shareBroken: "Ҳавола тўлиқ эмас. Уни қайтадан юборишларини сўранг.",
    blogLinkCopied: "Ҳаволадан нусха олинди",
    blogNoResults: "Бундай мақола топилмади. Бошқа сўз билан қидиринг.",
    blogClearSearch: "Ҳаммасини кўрсатиш",
    quickTitle: "Шу ерда ўгириб кўринг",
    quickHint: "Кирилл ёки лотинда ёзинг, сайт ўзи ўгиради.",
    quickPlaceholder: "Матнни шу ерга ёзинг ёки нусхасини қўйинг",
    quickResult: "Ўгирилган матн шу ерда чиқади",
    quickOpenFull: "Катта ойнада очиш",
    notFoundTitle: "Бундай саҳифа йўқ",
    notFoundText: "Манзил хато ёзилган ёки саҳифа олиб ташланган.",
    notFoundHome: "Бош саҳифага ўтиш",
    notFoundPopular: "Кўп ўқиладиган мақолалар",
    errorTitle: "Саҳифа очилмади",
    errorText: "Қуйидаги тугмани босинг. Ёзган матнингиз йўқолмайди.",
    errorRetry: "Қайта очиш",
    textTitle: "Матнни ўгириш",
    fileTitleWord: "Word файлни танланг",
    fileTitleExcel: "Excel файлни танланг",
    fileHintWord: ".docx файл, 10 MB гача",
    fileHintExcel: ".xlsx файл, 10 MB гача",
    filePrivate: "Файл ҳеч қаерга юборилмайди",
    toolsAll: "Ҳаммасини кўриш",
    blogGroupSpelling: "Тўғри ёзиш",
    blogGroupNew: "Янги алифбо",
    blogGroupFiles: "Файл ва клавиатура",
    blogContents: "Мақолада",
    faqAskTitle: "Саволингиз қолдими?",
    faqAskText: "Телеграмда ёзинг, ўзим жавоб бераман.",
    faqAskButton: "Телеграмда ёзиш",
  },

  "ru": {
    metaTitle: "Перевод с кириллицы на латиницу узбекский: текст, Word, Excel",
    metaDesc: "Переводчик узбекского текста с кириллицы на латиницу и обратно, онлайн и бесплатно. Файлы Word, Excel и PowerPoint: таблицы и формулы остаются на месте.",
    navBlog: "Статьи",
    navFaq: "Вопросы",
    navTools: "Возможности",
    navDonate: "Сказать спасибо",
    themeToggleDark: "Тёмный вид",
    themeToggleLight: "Светлый вид",

    heroTitlePre: "Узбекская кириллица в латиницу и обратно",

    uploaderErrFormat: "Этот файл не подходит. Выберите файл Word (.docx), Excel (.xlsx), PowerPoint (.pptx) или .txt.",
    uploaderErrOld: "Это файл старого типа. Откройте его в своей программе, сохраните через «Сохранить как» в .docx, .xlsx или .pptx и загрузите сюда.",
    uploaderErrPdf: "PDF напрямую не переводится. Откройте его в Word, сохраните как .docx и загрузите сюда.",
    uploaderErrSize: "Файл слишком большой. Выберите файл меньше 10 МБ.",
    uploaderErrEmpty: "В этом файле нет текста. Выберите другой файл.",
    uploaderErrRead: "Файл не открылся. Откройте его в своей программе, сохраните заново и загрузите ещё раз.",

    panelInputHeader: "Перевод букв",
    panelInputPlaceholder: "Напишите или вставьте текст сюда",
    panelOutputHeader: "Готовый текст",
    panelOutputCopy: "Копировать",
    panelOutputCopied: "Скопировано",
    panelOutputDownload: "Скачать",
    panelOutputPlaceholder: "Готовый текст появится здесь",
    panelPasteShortcut: "Чтобы вставить текст, нажмите вместе Ctrl и V",
    panelPasteTouch: "Нажмите на поле и удерживайте, затем выберите «Вставить»",
    panelPasteEmpty: "Нет скопированного текста. Сначала скопируйте текст.",
    panelPasteAction: "Вставить",
    panelQuickClear: "Удалить",

    scriptCyrillic: "Кириллица",
    scriptLatinOld: "Латиница",
    scriptLatinNew: "Новая латиница",
    scriptLatinNewShort: "Новая",
    scriptFromLabel: "Какими буквами написано:",
    scriptToLabel: "Какими буквами нужно:",
    directionSwap: "Поменять местами",


    blogTitle: "Статьи",
    blogSubtitle: "Пишу о том, как правильно писать по-узбекски кириллицей и латиницей.",
    blogViewAll: "Все статьи",
    blogUpdated: "Обновлено:",
    blogAllPosts: "Все статьи",
    blogSearchPlaceholder: "Найти статью",
    blogRelatedTitle: "Читайте ещё",
    blogScriptToggle: "Какими буквами читать:",

    faqTitle: "Вопросы и ответы",
    faqAll: "Все вопросы",
    faqQ0: "Что такое Kirillotin.uz?",
    faqA0: "Сайт, который переводит узбекский текст с кириллицы на латиницу и обратно. На новый алфавит (Ö, Ğ, Ş, Ç) тоже. Можно загрузить и файл Word, Excel или PowerPoint. Это мой проект, меня зовут Шохруз Исроилов.",
    faqQ1: "Как пользоваться сайтом?",
    faqA1: "Напишите текст или вставьте скопированный, и всё. Готовый текст на компьютере появится справа, на телефоне ниже. Потом нажмите «Копировать» и вставьте куда нужно.",
    faqQ2: "Нужно платить?",
    faqA2: "Нет, бесплатно. Регистрации тоже нет. Если захотите сказать спасибо, есть кнопка «Сказать спасибо», но это необязательно.",
    faqQ3: "Можно перевести файл Word или Excel?",
    faqA3: "Да, PowerPoint и TXT тоже. Нажмите «Загрузить файл» и выберите файл. Потом нажмите «Перевести» и «Скачать». Таблицы, формулы и картинки останутся на месте, поменяются только буквы.",
    faqQ4: "Мой текст увидят другие люди?",
    faqA4: "Нет, я его тоже не вижу. Текст и файлы никуда не отправляются, всё происходит на вашем телефоне или компьютере. Если закрыть страницу и открыть снова, текст останется. Поэтому на чужом компьютере удалите его кнопкой с крестиком.",
    faqQ5: "Чем латиница отличается от новой латиницы?",
    faqA5: "Сейчас мы пишем Oʻ, Gʻ, Sh, Ch. В новой латинице вместо них будут Ö, Ğ, Ş, Ç. Она начнёт действовать 22 апреля 2027 года, а до этого документы пишите обычной латиницей.",
    faqQ6: "Как правильно по-узбекски: kirill, kiril или krill?",
    faqA6: "Правильно kirill. Многие пишут kiril или krill, но это всё та же кириллица.",
    faqQ7: "Что делать, если слово переведено с ошибкой?",
    faqA7: "Напишите мне в Telegram: @Shohruz_Isroilov. Я исправлю. Если это документ или важное письмо, перечитайте его сами перед отправкой.",


    modalDonateTitle: "Сказать спасибо",
    modalDonateDesc: "Сайт бесплатный, рекламы нет. Если он вам пригодился и хочется сказать спасибо, вот карта. Сумма любая.",
    modalDonateCopy: "Скопировать",
    modalDonateCopied: "Скопировано",
    modalDonateCopiedToast: "Номер карты скопирован",
    modalDonateButton: "Скопировать номер карты",
    modalDonateCardLabel: "Номер карты",
    modalDonateCardHolderLabel: "Владелец карты",
    modalClose: "Закрыть",

    footerAbout: "О проекте",
    footerRights: "Все права защищены.",
    footerPrivacy: "Конфиденциальность",

    toastNoTextToCopy: "Сначала напишите текст",
    toastCopied: "Скопировано. Теперь вставьте, куда нужно.",
    toastCopyError: "Не удалось скопировать. Выделите текст и скопируйте сами.",
    toastCleared: "Текст удалён",
    toastReplaced: "Новый текст вставлен вместо старого",
    toastUndo: "Вернуть",
    toastFileLoadError: "Не получилось перевести файл. Попробуйте ещё раз или выберите другой.",
    offlineToast: "Интернет пропал, но сайт работает.",
    onlineToast: "Интернет снова есть.",
    pwaInstallTitle: "Установите сайт на телефон или компьютер",
    pwaInstallBtn: "Установить",
    pwaInstalled: "Установлено",
    pwaInstallDismiss: "Позже",
    pwaBadgeOffline: "Нет интернета",
    panelUploadFile: "Загрузить файл",
    fileTitle: "Сменить алфавит в файле",
    fileSaved: "Файл скачан",
    fileConvert: "Перевести",
    fileConverting: "Переводим...",
    fileReady: "Файл готов",
    fileOther: "Выбрать другой файл",
    fileRemove: "Убрать файл",
    fileAgain: "Скачать ещё раз",
    donateNudge: "Сайт вам помог?",
    panelDropHere: "Отпустите файл здесь",
    fileDragHint: "или перетащите файл сюда",
    panelDropHint: "Word, Excel, PowerPoint или TXT, до 10 МБ",
    navHome: "Главная",
    blogShare: "Отправить",
    shareTitle: "Отправить текст",
    shareDesc: "Скопируйте ссылку и отправьте её. Кто откроет ссылку, увидит этот текст.",
    shareTooLong: "Текст слишком длинный для ссылки. Скопируйте и отправьте сам текст.",
    shareLinkLabel: "Ссылка",
    shareCopyLink: "Скопировать ссылку",
    shareBroken: "Ссылка неполная. Попросите отправить её ещё раз.",
    blogLinkCopied: "Ссылка скопирована",
    blogNoResults: "Такой статьи нет. Попробуйте другое слово.",
    blogClearSearch: "Показать все",
    quickTitle: "Попробуйте прямо здесь",
    quickHint: "Пишите кириллицей или латиницей, сайт всё поймёт сам.",
    quickPlaceholder: "Напишите или вставьте текст сюда",
    quickResult: "Готовый текст появится здесь",
    quickOpenFull: "Открыть в большом окне",
    notFoundTitle: "Такой страницы нет",
    notFoundText: "Адрес написан с ошибкой или страницу убрали.",
    notFoundHome: "На главную",
    notFoundPopular: "Что читают чаще всего",
    errorTitle: "Страница не открылась",
    errorText: "Нажмите кнопку ниже. Ваш текст не пропадёт.",
    errorRetry: "Открыть снова",
    textTitle: "Перевести текст",
    fileTitleWord: "Выберите файл Word",
    fileTitleExcel: "Выберите файл Excel",
    fileHintWord: "Файл .docx, до 10 МБ",
    fileHintExcel: "Файл .xlsx, до 10 МБ",
    filePrivate: "Файл никуда не отправляется",
    toolsAll: "Показать всё",
    blogGroupSpelling: "Как писать правильно",
    blogGroupNew: "Новый алфавит",
    blogGroupFiles: "Файлы и клавиатура",
    blogContents: "В статье",
    faqAskTitle: "Остался вопрос?",
    faqAskText: "Напишите в Telegram, я отвечу сам.",
    faqAskButton: "Написать в Telegram",
  },

  "en": {
    metaTitle: "Uzbek Cyrillic to Latin Converter: Text, Word, Excel",
    metaDesc: "Convert Uzbek text between Cyrillic and Latin online for free. Word, Excel and PowerPoint files keep their tables, formulas and layout. No sign-up.",
    navBlog: "Articles",
    navFaq: "Questions",
    navTools: "Tools",
    navDonate: "Say thanks",
    themeToggleDark: "Dark view",
    themeToggleLight: "Light view",

    heroTitlePre: "Uzbek Cyrillic to Latin and back",

    uploaderErrFormat: "This file will not work here. Choose a Word (.docx), Excel (.xlsx), PowerPoint (.pptx) or .txt file.",
    uploaderErrOld: "This is an older file type. Open it in its own program, use “Save as” to make it .docx, .xlsx or .pptx, and choose it here again.",
    uploaderErrPdf: "A PDF cannot be converted directly. Open it in Word, save it as .docx and choose it here.",
    uploaderErrSize: "The file is too big. Choose one smaller than 10 MB.",
    uploaderErrEmpty: "There is no text in this file. Choose another one.",
    uploaderErrRead: "The file did not open. Open it in its own program, save it again and try once more.",

    panelInputHeader: "Convert text",
    panelInputPlaceholder: "Type or paste your text here",
    panelOutputHeader: "Converted text",
    panelOutputCopy: "Copy",
    panelOutputCopied: "Copied",
    panelOutputDownload: "Download",
    panelOutputPlaceholder: "The converted text appears here",
    panelPasteShortcut: "To paste your text, press Ctrl and V together",
    panelPasteTouch: "Press and hold the text field, then choose Paste",
    panelPasteEmpty: "There is no copied text. Copy some text first.",
    panelPasteAction: "Paste",
    panelQuickClear: "Delete",

    scriptCyrillic: "Cyrillic",
    scriptLatinOld: "Latin",
    scriptLatinNew: "New Latin",
    scriptLatinNewShort: "New Latin",
    scriptFromLabel: "It is written in:",
    scriptToLabel: "Change it to:",
    directionSwap: "Swap",


    blogTitle: "Articles",
    blogSubtitle: "I write about spelling Uzbek correctly in Cyrillic and Latin.",
    blogViewAll: "All articles",
    blogUpdated: "Updated:",
    blogAllPosts: "All articles",
    blogSearchPlaceholder: "Find an article",
    blogRelatedTitle: "Read next",
    blogScriptToggle: "Read it in:",

    faqTitle: "Questions and answers",
    faqAll: "All questions",
    faqQ0: "What is Kirillotin.uz?",
    faqA0: "A site that turns Uzbek Cyrillic text into Latin and back. It also does the new Latin alphabet (Ö, Ğ, Ş, Ç), and you can drop in a Word, Excel or PowerPoint file. I'm Shohruz Isroilov, and I made it myself.",
    faqQ1: "How do I use this site?",
    faqA1: "Type your text or paste it, that's all. The result shows up on the right on a computer and below on a phone. Then press “Copy” and paste it where you need it.",
    faqQ2: "Do I have to pay?",
    faqA2: "No, it's free, and there is no sign-up. If you want to say thanks, there is a button for that, but you don't have to.",
    faqQ3: "Can I convert a Word or Excel file?",
    faqA3: "Yes, PowerPoint and TXT too. Press “Upload a file” and pick your file. Then press “Convert” and “Download”. Tables, formulas and pictures stay in place, only the letters change.",
    faqQ4: "Can other people see my text?",
    faqA4: "No, and I can't see it either. Your text and files are not sent anywhere, everything happens on your own phone or computer. Your text is still there if you close the page and come back, so on someone else's computer delete it with the X button before you leave.",
    faqQ5: "What is the difference between Latin and New Latin?",
    faqA5: "Today we write Oʻ, Gʻ, Sh, Ch. In New Latin these become Ö, Ğ, Ş, Ç. It starts on 22 April 2027, so until then keep writing documents in today's Latin.",
    faqQ6: "Which is correct in Uzbek: kirill, kiril or krill?",
    faqA6: "It's kirill. Many people write kiril or krill, and they all mean the same Cyrillic script.",
    faqQ7: "What if a word comes out wrong?",
    faqA7: "Write to me on Telegram: @Shohruz_Isroilov. I'll fix it. If it's a document or an important letter, read it through yourself before you send it.",


    modalDonateTitle: "Say thanks",
    modalDonateDesc: "The site is free and has no ads. If it helped and you feel like saying thanks, here is the card. Any amount is fine.",
    modalDonateCopy: "Copy",
    modalDonateCopied: "Copied",
    modalDonateCopiedToast: "Card number copied",
    modalDonateButton: "Copy card number",
    modalDonateCardLabel: "Card number",
    modalDonateCardHolderLabel: "Cardholder",
    modalClose: "Close",

    footerAbout: "About",
    footerRights: "All rights reserved.",
    footerPrivacy: "Privacy",

    toastNoTextToCopy: "Type some text first",
    toastCopied: "Copied. Now paste it where you need it.",
    toastCopyError: "Could not copy. Select the text and copy it yourself.",
    toastCleared: "Text deleted",
    toastReplaced: "The new text replaced the old one",
    toastUndo: "Bring back",
    toastFileLoadError: "The file could not be converted. Try again or choose another one.",
    offlineToast: "The internet is off, but the site still works.",
    onlineToast: "The internet is back.",
    pwaInstallTitle: "Put the site on your phone or computer",
    pwaInstallBtn: "Install",
    pwaInstalled: "Installed",
    pwaInstallDismiss: "Later",
    pwaBadgeOffline: "No internet",
    panelUploadFile: "Upload a file",
    fileTitle: "Change the alphabet of a file",
    fileSaved: "The file is downloaded",
    fileConvert: "Convert",
    fileConverting: "Converting...",
    fileReady: "Your file is ready",
    fileOther: "Choose another file",
    fileRemove: "Remove the file",
    fileAgain: "Download again",
    donateNudge: "Did the site help you?",
    panelDropHere: "Drop the file here",
    fileDragHint: "or drag a file here",
    panelDropHint: "Word, Excel, PowerPoint or TXT, up to 10 MB",
    navHome: "Home",
    blogShare: "Share",
    shareTitle: "Share the text",
    shareDesc: "Copy the link and send it. Anyone who opens it will see this text.",
    shareTooLong: "The text is too long for a link. Copy the text itself and send it.",
    shareLinkLabel: "Link",
    shareCopyLink: "Copy the link",
    shareBroken: "The link is incomplete. Ask for it to be sent again.",
    blogLinkCopied: "Link copied",
    blogNoResults: "No such article. Try another word.",
    blogClearSearch: "Show all",
    quickTitle: "Try it right here",
    quickHint: "Write in Cyrillic or Latin, the site works it out.",
    quickPlaceholder: "Type or paste your text here",
    quickResult: "The converted text appears here",
    quickOpenFull: "Open the big version",
    notFoundTitle: "There is no such page",
    notFoundText: "The address has a mistake in it, or the page was removed.",
    notFoundHome: "Go to the home page",
    notFoundPopular: "Popular articles",
    errorTitle: "The page did not open",
    errorText: "Press the button below. Your text will not be lost.",
    errorRetry: "Open again",
    textTitle: "Convert text",
    fileTitleWord: "Choose a Word file",
    fileTitleExcel: "Choose an Excel file",
    fileHintWord: ".docx file, up to 10 MB",
    fileHintExcel: ".xlsx file, up to 10 MB",
    filePrivate: "The file is not sent anywhere",
    toolsAll: "Show everything",
    blogGroupSpelling: "Spelling",
    blogGroupNew: "New alphabet",
    blogGroupFiles: "Files and keyboard",
    blogContents: "In this article",
    faqAskTitle: "Still have a question?",
    faqAskText: "Write to me on Telegram and I will answer.",
    faqAskButton: "Write on Telegram",
  },
};

/** Questions on the home page, shown to visitors and sent as FAQPage data. */
export function homeFaqs(t: TranslationDict): { q: string; a: string }[] {
  return ([0, 1, 2, 3, 4, 5, 6, 7] as const).map((n) => ({ q: t[`faqQ${n}`], a: t[`faqA${n}`] }));
}
