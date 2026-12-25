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
  donorsTitle: string;
  donorsAll: string;
  donorsInvite: string;
  donorsInviteText: string;

  // Footer
  footerAbout: string;
  footerRights: string;
  footerPrivacy: string;
  footerBot: string;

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
  /** Read out by screen readers only. */
  navMenu: string;
  navLanguage: string;
  navPath: string;
  navSkip: string;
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
  /** {n} is the number of minutes. */
  blogReadingTime: string;
  blogRead: string;
  blogGroupAll: string;
  blogMore: string;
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
    metaDesc: "Oʻzbekcha matn, Word, Excel va PowerPoint fayllarni kirildan lotinga, lotindan kirilga va yangi lotin alifbosiga bepul oʻgiring. Roʻyxatdan oʻtish shart emas.",
    navBlog: "Maqolalar",
    navFaq: "Savol-javoblar",
    navTools: "Imkoniyatlar",
    navDonate: "Minnatdorchilik",
    themeToggleDark: "Qorongʻi koʻrinish",
    themeToggleLight: "Yorugʻ koʻrinish",

    heroTitlePre: "Kirilldan lotinga va lotindan kirillga",

    uploaderErrFormat: "Bu fayl toʻgʻri kelmaydi. Word (.docx), Excel (.xlsx), PowerPoint (.pptx) yoki .txt faylni tanlang.",
    uploaderErrOld: "Bu eski turdagi fayl. Uni oʻz dasturida oching, «Boshqa nom bilan saqlash» orqali .docx, .xlsx yoki .pptx qilib saqlang va shu yerga yuklang.",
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
    blogSubtitle: "Kirill va lotinda toʻgʻri yozish haqida.",
    blogViewAll: "Hamma maqolalar",
    blogUpdated: "Yangilandi:",
    blogAllPosts: "Hamma maqolalar",
    blogSearchPlaceholder: "Maqola qidirish",
    blogRelatedTitle: "Yana oʻqing",
    blogScriptToggle: "Qaysi harflarda oʻqiysiz:",

    faqTitle: "Savol-javoblar",
    faqAll: "Hamma savollar",
    faqQ0: "Kirillotin.uz nima?",
    faqA0: "Oʻzbekcha matnni kirilldan lotinga va lotindan kirillga oʻgiradigan sayt. Word, Excel va PowerPoint fayllarni ham oʻgiradi. Yangi lotin alifbosi (Ö, Ğ, Ş, Ç) ham bor.",
    faqQ1: "Bu saytdan qanday foydalanaman?",
    faqA1: "Matnni yozing yoki nusxasini qoʻying. Oʻgirilgani kompyuterda oʻng tomonda, telefonda pastda chiqadi. «Nusxa olish» tugmasini bosib, kerakli joyga qoʻyasiz.",
    faqQ2: "Pul toʻlash kerakmi?",
    faqA2: "Yoʻq, sayt bepul. Roʻyxatdan oʻtish ham shart emas. Xohlasangiz, «Minnatdorchilik» tugmasi orqali saytni qoʻllab-quvvatlashingiz mumkin.",
    faqQ3: "Word va Excel fayllarni oʻgirsa boʻladimi?",
    faqA3: "Ha, PowerPoint va TXT fayllarni ham. «Fayl yuklash» tugmasini bosib, faylni tanlang. Keyin «Oʻgirish» va «Yuklab olish» tugmalarini bosing. Jadval, formula va rasmlar joyida qoladi.",
    faqQ4: "Matnimni boshqalar koʻradimi?",
    faqA4: "Yoʻq. Matn va fayl hech qayerga yuborilmaydi, telefon yoki kompyuteringizning oʻzida oʻgiriladi. Yozganingiz saytga qayta kirganingizda ham turadi. Kompyuterdan boshqalar ham foydalansa, ishingiz tugagach matnni X tugmasi bilan oʻchiring.",
    faqQ5: "Lotin bilan yangi lotinning farqi nima?",
    faqA5: "Hozirgi lotinda Oʻ, Gʻ, Sh, Ch yoziladi, yangisida esa Ö, Ğ, Ş, Ç. Yangi alifbo 2027-yil 22-apreldan kuchga kiradi, ungacha hujjatlar hozirgi lotinda yoziladi.",
    faqQ6: "Kirill, kiril yoki krill: qaysi biri toʻgʻri?",
    faqA6: "Toʻgʻrisi kirill. «Kiril» va «krill» deb yozganda ham shu yozuv nazarda tutiladi.",
    faqQ7: "Soʻz xato oʻgirilsa, nima qilaman?",
    faqA7: "Telegram orqali xabar bering: @Shohruz_Isroilov. Hujjat va muhim xatlarni yuborishdan oldin oʻqib chiqing.",


    modalDonateTitle: "Minnatdorchilik",
    modalDonateDesc: "Sayt bepul, reklama ham yoʻq. Qoʻllab-quvvatlamoqchi boʻlsangiz, shu kartaga 5 000, 10 000 soʻm yoki istagancha pul oʻtkazishingiz mumkin. Rahmat!",
    modalDonateCopy: "Nusxa olish",
    modalDonateCopied: "Nusxa olindi",
    modalDonateCopiedToast: "Karta raqamidan nusxa olindi",
    modalDonateButton: "Karta raqamidan nusxa olish",
    modalDonateCardLabel: "Karta raqami",
    modalDonateCardHolderLabel: "Karta egasi",
    modalClose: "Yopish",
    donorsTitle: "Qoʻllab-quvvatlaganlar",
    donorsAll: "Hammasini koʻrish",
    donorsInvite: "Ismingiz saytda chiqishini istaysizmi?",
    donorsInviteText: "Pul oʻtkazgan boʻlsangiz, Telegram orqali ismingizni yozing. Ismingiz shu sahifada chiqadi, pul miqdori koʻrsatilmaydi.",

    footerAbout: "Loyiha haqida",
    footerRights: "Barcha huquqlar himoyalangan.",
    footerPrivacy: "Maxfiylik",
    footerBot: "Telegram bot",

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
    fileTitle: "Faylni oʻgirish",
    fileSaved: "Fayl yuklab olindi",
    fileConvert: "Oʻgirish",
    fileConverting: "Oʻgirilmoqda...",
    fileReady: "Fayl tayyor",
    fileOther: "Boshqa fayl tanlash",
    fileRemove: "Faylni olib tashlash",
    fileAgain: "Qayta yuklab olish",
    donateNudge: "Sayt foydali boʻlgan boʻlsa, 5 000 soʻm bilan qoʻllab-quvvatlashingiz mumkin.",
    panelDropHere: "Faylni shu yerga tashlang",
    fileDragHint: "yoki faylni shu yerga torting",
    panelDropHint: "Word, Excel, PowerPoint yoki TXT, 10 MB gacha",
    navHome: "Bosh sahifa",
    navMenu: "Menyu",
    navLanguage: "Tilni tanlash",
    navPath: "Siz turgan sahifa",
    navSkip: "Asosiy qismga oʻtish",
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
    notFoundTitle: "Sahifa topilmadi",
    notFoundText: "Manzil xato yozilgan yoki sahifa olib tashlangan boʻlishi mumkin.",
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
    blogReadingTime: "{n} daqiqada oʻqiladi",
    blogRead: "Oʻqish",
    blogGroupAll: "Hammasi",
    blogMore: "Koʻproq koʻrish",
    blogGroupSpelling: "Toʻgʻri yozish",
    blogGroupNew: "Yangi alifbo",
    blogGroupFiles: "Fayl va klaviatura",
    blogContents: "Mundarija",
    faqAskTitle: "Savolingiz qoldimi?",
    faqAskText: "Savol, kamchilik yoki takliflaringiz boʻlsa, Telegram orqali murojaat qiling.",
    faqAskButton: "Telegram orqali yozish",
  },

  "uz-cyr": {
    metaTitle: "Кирил лотин — кирилдан лотинга, лотиндан кирилга: Word, Excel",
    metaDesc: "Ўзбекча матн, Word, Excel ва PowerPoint файлларни кирилдан лотинга, лотиндан кирилга ва янги лотин алифбосига бепул ўгиринг. Рўйхатдан ўтиш шарт эмас.",
    navBlog: "Мақолалар",
    navFaq: "Савол-жавоблар",
    navTools: "Имкониятлар",
    navDonate: "Миннатдорчилик",
    themeToggleDark: "Қоронғи кўриниш",
    themeToggleLight: "Ёруғ кўриниш",

    heroTitlePre: "Кириллдан лотинга ва лотиндан кириллга",

    uploaderErrFormat: "Бу файл тўғри келмайди. Word (.docx), Excel (.xlsx), PowerPoint (.pptx) ёки .txt файлни танланг.",
    uploaderErrOld: "Бу эски турдаги файл. Уни ўз дастурида очинг, «Бошқа ном билан сақлаш» орқали .docx, .xlsx ёки .pptx қилиб сақланг ва шу ерга юкланг.",
    uploaderErrPdf: "PDF файл тўғридан-тўғри ўгирилмайди. Уни Word дастурида очинг, .docx қилиб сақланг ва шу ерга юкланг.",
    uploaderErrSize: "Файл жуда катта. 10 МБ дан кичик файл танланг.",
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
    blogSubtitle: "Кирилл ва лотинда тўғри ёзиш ҳақида.",
    blogViewAll: "Ҳамма мақолалар",
    blogUpdated: "Янгиланди:",
    blogAllPosts: "Ҳамма мақолалар",
    blogSearchPlaceholder: "Мақола қидириш",
    blogRelatedTitle: "Яна ўқинг",
    blogScriptToggle: "Қайси ҳарфларда ўқийсиз:",

    faqTitle: "Савол-жавоблар",
    faqAll: "Ҳамма саволлар",
    faqQ0: "Kirillotin.uz нима?",
    faqA0: "Ўзбекча матнни кириллдан лотинга ва лотиндан кириллга ўгирадиган сайт. Word, Excel ва PowerPoint файлларни ҳам ўгиради. Янги лотин алифбоси (Ö, Ğ, Ş, Ç) ҳам бор.",
    faqQ1: "Бу сайтдан қандай фойдаланаман?",
    faqA1: "Матнни ёзинг ёки нусхасини қўйинг. Ўгирилгани компьютерда ўнг томонда, телефонда пастда чиқади. «Нусха олиш» тугмасини босиб, керакли жойга қўясиз.",
    faqQ2: "Пул тўлаш керакми?",
    faqA2: "Йўқ, сайт бепул. Рўйхатдан ўтиш ҳам шарт эмас. Хоҳласангиз, «Миннатдорчилик» тугмаси орқали сайтни қўллаб-қувватлашингиз мумкин.",
    faqQ3: "Word ва Excel файлларни ўгирса бўладими?",
    faqA3: "Ҳа, PowerPoint ва TXT файлларни ҳам. «Файл юклаш» тугмасини босиб, файлни танланг. Кейин «Ўгириш» ва «Юклаб олиш» тугмаларини босинг. Жадвал, формула ва расмлар жойида қолади.",
    faqQ4: "Матнимни бошқалар кўрадими?",
    faqA4: "Йўқ. Матн ва файл ҳеч қаерга юборилмайди, телефон ёки компьютерингизнинг ўзида ўгирилади. Ёзганингиз сайтга қайта кирганингизда ҳам туради. Компьютердан бошқалар ҳам фойдаланса, ишингиз тугагач матнни X тугмаси билан ўчиринг.",
    faqQ5: "Лотин билан янги лотиннинг фарқи нима?",
    faqA5: "Ҳозирги лотинда Oʻ, Gʻ, Sh, Ch ёзилади, янгисида эса Ö, Ğ, Ş, Ç. Янги алифбо 2027 йил 22 апрелдан кучга киради, унгача ҳужжатлар ҳозирги лотинда ёзилади.",
    faqQ6: "Кирилл, кирил ёки крилл: қайси бири тўғри?",
    faqA6: "Тўғриси кирилл. «Кирил» ва «крилл» деб ёзганда ҳам шу ёзув назарда тутилади.",
    faqQ7: "Сўз хато ўгирилса, нима қиламан?",
    faqA7: "Telegram орқали хабар беринг: @Shohruz_Isroilov. Ҳужжат ва муҳим хатларни юборишдан олдин ўқиб чиқинг.",


    modalDonateTitle: "Миннатдорчилик",
    modalDonateDesc: "Сайт бепул, реклама ҳам йўқ. Қўллаб-қувватламоқчи бўлсангиз, шу картага 5 000, 10 000 сўм ёки истаганча пул ўтказишингиз мумкин. Раҳмат!",
    modalDonateCopy: "Нусха олиш",
    modalDonateCopied: "Нусха олинди",
    modalDonateCopiedToast: "Карта рақамидан нусха олинди",
    modalDonateButton: "Карта рақамидан нусха олиш",
    modalDonateCardLabel: "Карта рақами",
    modalDonateCardHolderLabel: "Карта эгаси",
    modalClose: "Ёпиш",
    donorsTitle: "Қўллаб-қувватлаганлар",
    donorsAll: "Ҳаммасини кўриш",
    donorsInvite: "Исмингиз сайтда чиқишини истайсизми?",
    donorsInviteText: "Пул ўтказган бўлсангиз, Telegram орқали исмингизни ёзинг. Исмингиз шу саҳифада чиқади, пул миқдори кўрсатилмайди.",

    footerAbout: "Лойиҳа ҳақида",
    footerRights: "Барча ҳуқуқлар ҳимояланган.",
    footerPrivacy: "Махфийлик",
    footerBot: "Telegram бот",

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
    fileTitle: "Файлни ўгириш",
    fileSaved: "Файл юклаб олинди",
    fileConvert: "Ўгириш",
    fileConverting: "Ўгирилмоқда...",
    fileReady: "Файл тайёр",
    fileOther: "Бошқа файл танлаш",
    fileRemove: "Файлни олиб ташлаш",
    fileAgain: "Қайта юклаб олиш",
    donateNudge: "Сайт фойдали бўлган бўлса, 5 000 сўм билан қўллаб-қувватлашингиз мумкин.",
    panelDropHere: "Файлни шу ерга ташланг",
    fileDragHint: "ёки файлни шу ерга тортинг",
    panelDropHint: "Word, Excel, PowerPoint ёки TXT, 10 МБ гача",
    navHome: "Бош саҳифа",
    navMenu: "Меню",
    navLanguage: "Тилни танлаш",
    navPath: "Сиз турган саҳифа",
    navSkip: "Асосий қисмга ўтиш",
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
    notFoundTitle: "Саҳифа топилмади",
    notFoundText: "Манзил хато ёзилган ёки саҳифа олиб ташланган бўлиши мумкин.",
    notFoundHome: "Бош саҳифага ўтиш",
    notFoundPopular: "Кўп ўқиладиган мақолалар",
    errorTitle: "Саҳифа очилмади",
    errorText: "Қуйидаги тугмани босинг. Ёзган матнингиз йўқолмайди.",
    errorRetry: "Қайта очиш",
    textTitle: "Матнни ўгириш",
    fileTitleWord: "Word файлни танланг",
    fileTitleExcel: "Excel файлни танланг",
    fileHintWord: ".docx файл, 10 МБ гача",
    fileHintExcel: ".xlsx файл, 10 МБ гача",
    filePrivate: "Файл ҳеч қаерга юборилмайди",
    toolsAll: "Ҳаммасини кўриш",
    blogReadingTime: "{n} дақиқада ўқилади",
    blogRead: "Ўқиш",
    blogGroupAll: "Ҳаммаси",
    blogMore: "Кўпроқ кўриш",
    blogGroupSpelling: "Тўғри ёзиш",
    blogGroupNew: "Янги алифбо",
    blogGroupFiles: "Файл ва клавиатура",
    blogContents: "Мундарижа",
    faqAskTitle: "Саволингиз қолдими?",
    faqAskText: "Савол, камчилик ёки таклифларингиз бўлса, Telegram орқали мурожаат қилинг.",
    faqAskButton: "Telegram орқали ёзиш",
  },

  "ru": {
    metaTitle: "Перевод с узбекской кириллицы на латиницу: текст, Word, Excel",
    metaDesc: "Переводчик узбекского текста с кириллицы на латиницу, новую латиницу и обратно, онлайн и бесплатно. Таблицы и формулы в Word, Excel и PowerPoint остаются на месте.",
    navBlog: "Статьи",
    navFaq: "Вопросы",
    navTools: "Возможности",
    navDonate: "Сказать спасибо",
    themeToggleDark: "Тёмная тема",
    themeToggleLight: "Светлая тема",

    heroTitlePre: "Узбекская кириллица в латиницу и обратно",

    uploaderErrFormat: "Этот файл не подходит. Выберите файл Word (.docx), Excel (.xlsx), PowerPoint (.pptx) или .txt.",
    uploaderErrOld: "Это файл старого типа. Откройте его в той программе, где он создан, сохраните через «Сохранить как» в .docx, .xlsx или .pptx и загрузите сюда.",
    uploaderErrPdf: "PDF напрямую не переводится. Откройте его в Word, сохраните как .docx и загрузите сюда.",
    uploaderErrSize: "Файл слишком большой. Выберите файл меньше 10 МБ.",
    uploaderErrEmpty: "В этом файле нет текста. Выберите другой файл.",
    uploaderErrRead: "Не удалось открыть файл. Откройте его в той программе, где он создан, сохраните заново и загрузите ещё раз.",

    panelInputHeader: "Перевод текста",
    panelInputPlaceholder: "Напишите или вставьте текст сюда",
    panelOutputHeader: "Готовый текст",
    panelOutputCopy: "Скопировать",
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
    blogSubtitle: "Как правильно писать на узбекской кириллице и латинице.",
    blogViewAll: "Все статьи",
    blogUpdated: "Обновлено:",
    blogAllPosts: "Все статьи",
    blogSearchPlaceholder: "Найти статью",
    blogRelatedTitle: "Читайте ещё",
    blogScriptToggle: "Какими буквами читать:",

    faqTitle: "Вопросы и ответы",
    faqAll: "Все вопросы",
    faqQ0: "Что такое Kirillotin.uz?",
    faqA0: "Сайт переводит узбекский текст с кириллицы на латиницу и обратно, а также файлы Word, Excel и PowerPoint. Новый латинский алфавит (Ö, Ğ, Ş, Ç) тоже есть.",
    faqQ1: "Как пользоваться сайтом?",
    faqA1: "Введите текст или вставьте скопированный. Готовый текст появится справа на компьютере и ниже на телефоне. Затем нажмите «Скопировать» и вставьте его в нужное место.",
    faqQ2: "Нужно ли платить?",
    faqA2: "Нет, сайт бесплатный и без регистрации. При желании его можно поддержать кнопкой «Сказать спасибо».",
    faqQ3: "Можно ли перевести файл Word или Excel?",
    faqA3: "Да, а также файлы PowerPoint и TXT. Нажмите «Загрузить файл» и выберите файл, затем нажмите «Перевести» и «Скачать». Таблицы, формулы и изображения останутся на месте.",
    faqQ4: "Увидят ли мой текст другие люди?",
    faqA4: "Нет. Текст и файлы никуда не отправляются: всё переводится на вашем телефоне или компьютере. Введённый текст останется, даже если закрыть страницу. Если компьютером пользуются и другие, удалите текст крестиком, когда закончите.",
    faqQ5: "Чем латиница отличается от новой латиницы?",
    faqA5: "В нынешней латинице пишут Oʻ, Gʻ, Sh, Ch, в новой — Ö, Ğ, Ş, Ç. Новый алфавит вступает в силу 22 апреля 2027 года. До этого документы пишут на нынешней латинице.",
    faqQ6: "Как правильно по-узбекски: kirill, kiril или krill?",
    faqA6: "Правильно kirill. Когда пишут kiril или krill, имеют в виду то же самое.",
    faqQ7: "Что делать, если слово переведено с ошибкой?",
    faqA7: "Сообщите в Telegram: @Shohruz_Isroilov. Документы и важные письма перечитывайте перед отправкой.",


    modalDonateTitle: "Сказать спасибо",
    modalDonateDesc: "Сайт бесплатный, рекламы нет. Если хотите его поддержать, можно перевести на эту карту 5 000, 10 000 сумов или любую другую сумму. Спасибо!",
    modalDonateCopy: "Скопировать",
    modalDonateCopied: "Скопировано",
    modalDonateCopiedToast: "Номер карты скопирован",
    modalDonateButton: "Скопировать номер карты",
    modalDonateCardLabel: "Номер карты",
    modalDonateCardHolderLabel: "Владелец карты",
    modalClose: "Закрыть",
    donorsTitle: "Кто поддержал сайт",
    donorsAll: "Показать всех",
    donorsInvite: "Хотите, чтобы ваше имя было на сайте?",
    donorsInviteText: "Если вы перевели деньги, напишите своё имя в Telegram. Оно появится на этой странице, сумма не указывается.",

    footerAbout: "О проекте",
    footerRights: "Все права защищены.",
    footerPrivacy: "Конфиденциальность",
    footerBot: "Telegram-бот",

    toastNoTextToCopy: "Сначала напишите текст",
    toastCopied: "Скопировано. Теперь вставьте текст в нужное место.",
    toastCopyError: "Не удалось скопировать. Выделите текст и скопируйте его вручную.",
    toastCleared: "Текст удалён",
    toastReplaced: "Новый текст вставлен вместо старого",
    toastUndo: "Вернуть",
    toastFileLoadError: "Не удалось перевести файл. Попробуйте ещё раз или выберите другой.",
    offlineToast: "Интернет пропал, но сайт работает.",
    onlineToast: "Интернет снова подключён.",
    pwaInstallTitle: "Установите сайт на телефон или компьютер",
    pwaInstallBtn: "Установить",
    pwaInstalled: "Установлено",
    pwaInstallDismiss: "Позже",
    pwaBadgeOffline: "Нет интернета",
    panelUploadFile: "Загрузить файл",
    fileTitle: "Перевести файл",
    fileSaved: "Файл скачан",
    fileConvert: "Перевести",
    fileConverting: "Переводим...",
    fileReady: "Файл готов",
    fileOther: "Выбрать другой файл",
    fileRemove: "Убрать файл",
    fileAgain: "Скачать ещё раз",
    donateNudge: "Если сайт был полезен, его можно поддержать: например, на 5 000 сумов.",
    panelDropHere: "Отпустите файл здесь",
    fileDragHint: "или перетащите файл сюда",
    panelDropHint: "Word, Excel, PowerPoint или TXT, до 10 МБ",
    navHome: "Главная",
    navMenu: "Меню",
    navLanguage: "Выбор языка",
    navPath: "Вы здесь",
    navSkip: "Перейти к содержанию",
    blogShare: "Поделиться",
    shareTitle: "Поделиться текстом",
    shareDesc: "Скопируйте ссылку и отправьте её. Тот, кто откроет ссылку, увидит этот текст.",
    shareTooLong: "Текст слишком длинный для ссылки. Скопируйте и отправьте сам текст.",
    shareLinkLabel: "Ссылка",
    shareCopyLink: "Скопировать ссылку",
    shareBroken: "Ссылка неполная. Попросите отправить её ещё раз.",
    blogLinkCopied: "Ссылка скопирована",
    blogNoResults: "Такой статьи нет. Попробуйте другое слово.",
    blogClearSearch: "Показать все",
    quickTitle: "Попробуйте прямо здесь",
    quickHint: "Пишите кириллицей или латиницей: сайт переведёт сам.",
    quickPlaceholder: "Напишите или вставьте текст сюда",
    quickResult: "Готовый текст появится здесь",
    quickOpenFull: "Открыть в большом окне",
    notFoundTitle: "Страница не найдена",
    notFoundText: "Возможно, в адресе ошибка или страницу удалили.",
    notFoundHome: "На главную",
    notFoundPopular: "Популярные статьи",
    errorTitle: "Не удалось открыть страницу",
    errorText: "Нажмите кнопку ниже. Ваш текст не пропадёт.",
    errorRetry: "Открыть снова",
    textTitle: "Перевести текст",
    fileTitleWord: "Выберите файл Word",
    fileTitleExcel: "Выберите файл Excel",
    fileHintWord: "Файл .docx, до 10 МБ",
    fileHintExcel: "Файл .xlsx, до 10 МБ",
    filePrivate: "Файл никуда не отправляется",
    toolsAll: "Показать всё",
    blogReadingTime: "{n} мин чтения",
    blogRead: "Читать",
    blogGroupAll: "Все",
    blogMore: "Показать ещё",
    blogGroupSpelling: "Правописание",
    blogGroupNew: "Новый алфавит",
    blogGroupFiles: "Файлы и клавиатура",
    blogContents: "Содержание",
    faqAskTitle: "Остался вопрос?",
    faqAskText: "С вопросами, замечаниями и предложениями пишите в Telegram.",
    faqAskButton: "Написать в Telegram",
  },

  "en": {
    metaTitle: "Uzbek Cyrillic to Latin Converter: Text, Word, Excel",
    metaDesc: "Convert Uzbek text between Cyrillic, Latin and the new Latin alphabet online for free. Word, Excel and PowerPoint files keep their tables, formulas and layout.",
    navBlog: "Articles",
    navFaq: "FAQ",
    navTools: "Tools",
    navDonate: "Say thanks",
    themeToggleDark: "Dark theme",
    themeToggleLight: "Light theme",

    heroTitlePre: "Uzbek Cyrillic to Latin and back",

    uploaderErrFormat: "This file type is not supported. Choose a Word (.docx), Excel (.xlsx), PowerPoint (.pptx) or .txt file.",
    uploaderErrOld: "This is an older file type. Open it in the program it was made in, use “Save as” to make it .docx, .xlsx or .pptx, and upload it here.",
    uploaderErrPdf: "A PDF cannot be converted directly. Open it in Word, save it as .docx and upload it here.",
    uploaderErrSize: "The file is too big. Choose one smaller than 10 MB.",
    uploaderErrEmpty: "There is no text in this file. Choose another one.",
    uploaderErrRead: "The file could not be opened. Open it in the program it was made in, save it again and upload it once more.",

    panelInputHeader: "Convert text",
    panelInputPlaceholder: "Type or paste your text here",
    panelOutputHeader: "Converted text",
    panelOutputCopy: "Copy",
    panelOutputCopied: "Copied",
    panelOutputDownload: "Download",
    panelOutputPlaceholder: "The converted text will appear here",
    panelPasteShortcut: "To paste your text, press Ctrl and V together",
    panelPasteTouch: "Press and hold the text field, then choose Paste",
    panelPasteEmpty: "Nothing has been copied yet. Copy some text first.",
    panelPasteAction: "Paste",
    panelQuickClear: "Clear",

    scriptCyrillic: "Cyrillic",
    scriptLatinOld: "Latin",
    scriptLatinNew: "New Latin",
    scriptLatinNewShort: "New Latin",
    scriptFromLabel: "Written in:",
    scriptToLabel: "Convert to:",
    directionSwap: "Swap",


    blogTitle: "Articles",
    blogSubtitle: "How to write correctly in Uzbek Cyrillic and Latin.",
    blogViewAll: "All articles",
    blogUpdated: "Updated:",
    blogAllPosts: "All articles",
    blogSearchPlaceholder: "Find an article",
    blogRelatedTitle: "Read next",
    blogScriptToggle: "Read in:",

    faqTitle: "Questions and answers",
    faqAll: "All questions",
    faqQ0: "What is Kirillotin.uz?",
    faqA0: "A site that converts Uzbek text from Cyrillic to Latin and back. It also converts Word, Excel and PowerPoint files and supports the new Latin alphabet (Ö, Ğ, Ş, Ç).",
    faqQ1: "How do I use this site?",
    faqA1: "Type your text or paste it. The converted text appears on the right on a computer and below on a phone. Then press “Copy” and paste it where you need it.",
    faqQ2: "Do I have to pay?",
    faqA2: "No, the site is free and you don't need to register. If you like, you can support it with the “Say thanks” button.",
    faqQ3: "Can I convert a Word or Excel file?",
    faqA3: "Yes, and PowerPoint and TXT files as well. Press “Upload a file” and choose your file, then press “Convert” and “Download”. Tables, formulas and pictures stay in place.",
    faqQ4: "Can other people see my text?",
    faqA4: "No. Your text and files are not sent anywhere: they are converted on your own phone or computer. Your text stays there even after you close the page. If other people use the same computer, clear the text with the X button when you finish.",
    faqQ5: "What is the difference between Latin and New Latin?",
    faqA5: "The current Latin alphabet uses Oʻ, Gʻ, Sh, Ch; the new one uses Ö, Ğ, Ş, Ç. The new alphabet takes effect on 22 April 2027. Until then, documents are written in the current one.",
    faqQ6: "Which is correct in Uzbek: kirill, kiril or krill?",
    faqA6: "The correct spelling is kirill. People who write kiril or krill mean the same script.",
    faqQ7: "What if a word comes out wrong?",
    faqA7: "Please report it on Telegram: @Shohruz_Isroilov. Read documents and important letters through before you send them.",


    modalDonateTitle: "Say thanks",
    modalDonateDesc: "The site is free and has no ads. If you would like to support it, you can send 5,000 or 10,000 soʻm, or any other amount, to this card. Thank you!",
    modalDonateCopy: "Copy",
    modalDonateCopied: "Copied",
    modalDonateCopiedToast: "Card number copied",
    modalDonateButton: "Copy card number",
    modalDonateCardLabel: "Card number",
    modalDonateCardHolderLabel: "Cardholder",
    modalClose: "Close",
    donorsTitle: "People who supported the site",
    donorsAll: "See everyone",
    donorsInvite: "Would you like your name on the site?",
    donorsInviteText: "If you have sent money, send your name on Telegram. It will appear on this page, without the amount.",

    footerAbout: "About",
    footerRights: "All rights reserved.",
    footerPrivacy: "Privacy",
    footerBot: "Telegram bot",

    toastNoTextToCopy: "Type some text first",
    toastCopied: "Copied. Now paste it where you need it.",
    toastCopyError: "Could not copy. Select the text and copy it manually.",
    toastCleared: "Text cleared",
    toastReplaced: "The new text replaced the old one",
    toastUndo: "Undo",
    toastFileLoadError: "The file could not be converted. Try again or choose another one.",
    offlineToast: "You are offline, but the site still works.",
    onlineToast: "You are back online.",
    pwaInstallTitle: "Install the site on your phone or computer",
    pwaInstallBtn: "Install",
    pwaInstalled: "Installed",
    pwaInstallDismiss: "Later",
    pwaBadgeOffline: "No internet",
    panelUploadFile: "Upload a file",
    fileTitle: "Convert a file",
    fileSaved: "File downloaded",
    fileConvert: "Convert",
    fileConverting: "Converting...",
    fileReady: "Your file is ready",
    fileOther: "Choose another file",
    fileRemove: "Remove the file",
    fileAgain: "Download again",
    donateNudge: "If the site was useful, you can support it with 5,000 soʻm.",
    panelDropHere: "Drop the file here",
    fileDragHint: "or drag a file here",
    panelDropHint: "Word, Excel, PowerPoint or TXT, up to 10 MB",
    navHome: "Home",
    navMenu: "Menu",
    navLanguage: "Choose a language",
    navPath: "You are here",
    navSkip: "Skip to main content",
    blogShare: "Share",
    shareTitle: "Share the text",
    shareDesc: "Copy the link and send it. Anyone who opens it will see this text.",
    shareTooLong: "The text is too long for a link. Copy the text itself and send it.",
    shareLinkLabel: "Link",
    shareCopyLink: "Copy the link",
    shareBroken: "The link is incomplete. Ask the sender to send it again.",
    blogLinkCopied: "Link copied",
    blogNoResults: "No articles found. Try another word.",
    blogClearSearch: "Show all",
    quickTitle: "Try it right here",
    quickHint: "Write in Cyrillic or Latin: the site converts it automatically.",
    quickPlaceholder: "Type or paste your text here",
    quickResult: "The converted text will appear here",
    quickOpenFull: "Open in a larger window",
    notFoundTitle: "Page not found",
    notFoundText: "The address may be wrong, or the page may have been removed.",
    notFoundHome: "Go to the home page",
    notFoundPopular: "Popular articles",
    errorTitle: "The page could not be opened",
    errorText: "Press the button below. Your text will not be lost.",
    errorRetry: "Try again",
    textTitle: "Convert text",
    fileTitleWord: "Choose a Word file",
    fileTitleExcel: "Choose an Excel file",
    fileHintWord: ".docx file, up to 10 MB",
    fileHintExcel: ".xlsx file, up to 10 MB",
    filePrivate: "The file is not sent anywhere",
    toolsAll: "See all",
    blogReadingTime: "{n} min read",
    blogRead: "Read",
    blogGroupAll: "All",
    blogMore: "Show more",
    blogGroupSpelling: "Spelling",
    blogGroupNew: "New alphabet",
    blogGroupFiles: "Files and keyboard",
    blogContents: "In this article",
    faqAskTitle: "Still have a question?",
    faqAskText: "If you have a question, problem or suggestion, please get in touch on Telegram.",
    faqAskButton: "Message on Telegram",
  },
};

/** Questions on the home page, shown to visitors and sent as FAQPage data. */
export function homeFaqs(t: TranslationDict): { q: string; a: string }[] {
  return ([0, 1, 2, 3, 4, 5, 6, 7] as const).map((n) => ({ q: t[`faqQ${n}`], a: t[`faqA${n}`] }));
}
