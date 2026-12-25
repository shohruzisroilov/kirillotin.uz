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
    blogSubtitle: "Kirill va lotin alifbosida toʻgʻri yozish boʻyicha qoʻllanmalar.",
    blogViewAll: "Hamma maqolalar",
    blogUpdated: "Yangilandi:",
    blogAllPosts: "Hamma maqolalar",
    blogSearchPlaceholder: "Maqola qidirish",
    blogRelatedTitle: "Yana oʻqing",
    blogScriptToggle: "Qaysi harflarda oʻqiysiz:",

    faqTitle: "Savol-javoblar",
    faqAll: "Hamma savollar",
    faqQ0: "Kirillotin.uz nima?",
    faqA0: "Kirillotin.uz — oʻzbekcha matn hamda Word, Excel va PowerPoint fayllarni kirilldan lotinga va lotindan kirillga oʻgiradigan bepul sayt. Yangi lotin alifbosi (Ö, Ğ, Ş, Ç) ham bor. Sayt muallifi — Shohruz Isroilov.",
    faqQ1: "Bu saytdan qanday foydalanaman?",
    faqA1: "Matnni yozing yoki nusxasini qoʻying. Oʻgirilgan matn kompyuterda oʻng tomonda, telefonda pastda chiqadi. Soʻng «Nusxa olish» tugmasini bosib, matnni kerakli joyga qoʻying.",
    faqQ2: "Pul toʻlash kerakmi?",
    faqA2: "Yoʻq, sayt bepul. Roʻyxatdan oʻtish ham talab qilinmaydi. Saytni qoʻllab-quvvatlamoqchi boʻlsangiz, «Minnatdorchilik» tugmasidan foydalanishingiz mumkin, bu ixtiyoriy.",
    faqQ3: "Word va Excel fayllarni oʻgirsa boʻladimi?",
    faqA3: "Ha. PowerPoint va TXT fayllarni ham oʻgirish mumkin. «Fayl yuklash» tugmasini bosib, faylni tanlang, soʻng «Oʻgirish» va «Yuklab olish» tugmalarini bosing. Jadval, formula va rasmlar joyida qoladi.",
    faqQ4: "Matnimni boshqalar koʻradimi?",
    faqA4: "Yoʻq. Matn va fayllaringiz hech qayerga yuborilmaydi, ularni men ham koʻra olmayman. Hammasi telefon yoki kompyuteringizning oʻzida oʻgiriladi. Yozgan matningiz sahifani yopib ochganda ham saqlanib turadi. Umumiy kompyuterdan foydalansangiz, ish tugagach matnni X tugmasi bilan oʻchiring.",
    faqQ5: "Lotin bilan yangi lotinning farqi nima?",
    faqA5: "Hozirgi lotin alifbosida Oʻ, Gʻ, Sh, Ch yoziladi. Yangi alifboda ularning oʻrniga Ö, Ğ, Ş, Ç keladi. Yangi alifbo 2027-yil 22-apreldan kuchga kiradi, unga qadar hujjatlar hozirgi lotin alifbosida yoziladi.",
    faqQ6: "Kirill, kiril yoki krill: qaysi biri toʻgʻri?",
    faqA6: "Toʻgʻri yozilishi — kirill. «Kiril» va «krill» deb ham koʻp yoziladi, uchalasi ham bitta yozuvni bildiradi.",
    faqQ7: "Soʻz xato oʻgirilsa, nima qilaman?",
    faqA7: "Xatoni topsangiz, Telegram orqali xabar bering: @Shohruz_Isroilov. Uni albatta koʻrib chiqaman. Hujjat va muhim xatlarni yuborishdan oldin oʻqib chiqishingizni soʻrayman.",


    modalDonateTitle: "Minnatdorchilik",
    modalDonateDesc: "Sayt bepul va reklamasiz ishlaydi. Uni qoʻllab-quvvatlamoqchi boʻlsangiz, quyidagi kartaga istalgan miqdorda mablagʻ oʻtkazishingiz mumkin. Eʼtiboringiz uchun rahmat!",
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
    faqAskText: "Savol, kamchilik yoki takliflaringiz boʻlsa, Telegram orqali murojaat qiling.",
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
    blogSubtitle: "Кирилл ва лотин алифбосида тўғри ёзиш бўйича қўлланмалар.",
    blogViewAll: "Ҳамма мақолалар",
    blogUpdated: "Янгиланди:",
    blogAllPosts: "Ҳамма мақолалар",
    blogSearchPlaceholder: "Мақола қидириш",
    blogRelatedTitle: "Яна ўқинг",
    blogScriptToggle: "Қайси ҳарфларда ўқийсиз:",

    faqTitle: "Савол-жавоблар",
    faqAll: "Ҳамма саволлар",
    faqQ0: "Kirillotin.uz нима?",
    faqA0: "Kirillotin.uz — ўзбекча матн ҳамда Word, Excel ва PowerPoint файлларни кириллдан лотинга ва лотиндан кириллга ўгирадиган бепул сайт. Янги лотин алифбоси (Ö, Ğ, Ş, Ç) ҳам бор. Сайт муаллифи — Шоҳруз Исроилов.",
    faqQ1: "Бу сайтдан қандай фойдаланаман?",
    faqA1: "Матнни ёзинг ёки нусхасини қўйинг. Ўгирилган матн компьютерда ўнг томонда, телефонда пастда чиқади. Сўнг «Нусха олиш» тугмасини босиб, матнни керакли жойга қўйинг.",
    faqQ2: "Пул тўлаш керакми?",
    faqA2: "Йўқ, сайт бепул. Рўйхатдан ўтиш ҳам талаб қилинмайди. Сайтни қўллаб-қувватламоқчи бўлсангиз, «Миннатдорчилик» тугмасидан фойдаланишингиз мумкин, бу ихтиёрий.",
    faqQ3: "Word ва Excel файлларни ўгирса бўладими?",
    faqA3: "Ҳа. PowerPoint ва TXT файлларни ҳам ўгириш мумкин. «Файл юклаш» тугмасини босиб, файлни танланг, сўнг «Ўгириш» ва «Юклаб олиш» тугмаларини босинг. Жадвал, формула ва расмлар жойида қолади.",
    faqQ4: "Матнимни бошқалар кўрадими?",
    faqA4: "Йўқ. Матн ва файлларингиз ҳеч қаерга юборилмайди, уларни мен ҳам кўра олмайман. Ҳаммаси телефон ёки компьютерингизнинг ўзида ўгирилади. Ёзган матнингиз саҳифани ёпиб очганда ҳам сақланиб туради. Умумий компьютердан фойдалансангиз, иш тугагач матнни X тугмаси билан ўчиринг.",
    faqQ5: "Лотин билан янги лотиннинг фарқи нима?",
    faqA5: "Ҳозирги лотин алифбосида Oʻ, Gʻ, Sh, Ch ёзилади. Янги алифбода уларнинг ўрнига Ö, Ğ, Ş, Ç келади. Янги алифбо 2027 йил 22 апрелдан кучга киради, унга қадар ҳужжатлар ҳозирги лотин алифбосида ёзилади.",
    faqQ6: "Кирилл, кирил ёки крилл: қайси бири тўғри?",
    faqA6: "Тўғри ёзилиши — кирилл. «Кирил» ва «крилл» деб ҳам кўп ёзилади, учаласи ҳам битта ёзувни билдиради.",
    faqQ7: "Сўз хато ўгирилса, нима қиламан?",
    faqA7: "Хатони топсангиз, Telegram орқали хабар беринг: @Shohruz_Isroilov. Уни албатта кўриб чиқаман. Ҳужжат ва муҳим хатларни юборишдан олдин ўқиб чиқишингизни сўрайман.",


    modalDonateTitle: "Миннатдорчилик",
    modalDonateDesc: "Сайт бепул ва рекламасиз ишлайди. Уни қўллаб-қувватламоқчи бўлсангиз, қуйидаги картага исталган миқдорда маблағ ўтказишингиз мумкин. Эътиборингиз учун раҳмат!",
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
    faqAskText: "Савол, камчилик ёки таклифларингиз бўлса, Telegram орқали мурожаат қилинг.",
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
    blogSubtitle: "Руководства по правописанию на узбекской кириллице и латинице.",
    blogViewAll: "Все статьи",
    blogUpdated: "Обновлено:",
    blogAllPosts: "Все статьи",
    blogSearchPlaceholder: "Найти статью",
    blogRelatedTitle: "Читайте ещё",
    blogScriptToggle: "Какими буквами читать:",

    faqTitle: "Вопросы и ответы",
    faqAll: "Все вопросы",
    faqQ0: "Что такое Kirillotin.uz?",
    faqA0: "Kirillotin.uz — бесплатный сайт, который переводит узбекский текст и файлы Word, Excel и PowerPoint с кириллицы на латиницу и обратно. Поддерживается и новый латинский алфавит (Ö, Ğ, Ş, Ç). Автор сайта — Шохруз Исроилов.",
    faqQ1: "Как пользоваться сайтом?",
    faqA1: "Введите текст или вставьте скопированный. Готовый текст появится справа на компьютере и ниже на телефоне. Затем нажмите «Копировать» и вставьте его в нужное место.",
    faqQ2: "Нужно платить?",
    faqA2: "Нет, сайт бесплатный, регистрация не требуется. Если вы хотите поддержать сайт, воспользуйтесь кнопкой «Сказать спасибо», это по желанию.",
    faqQ3: "Можно перевести файл Word или Excel?",
    faqA3: "Да, а также файлы PowerPoint и TXT. Нажмите «Загрузить файл» и выберите файл, затем нажмите «Перевести» и «Скачать». Таблицы, формулы и изображения останутся на месте.",
    faqQ4: "Мой текст увидят другие люди?",
    faqA4: "Нет. Ваш текст и файлы никуда не отправляются, я тоже не могу их увидеть. Всё выполняется на вашем телефоне или компьютере. Введённый текст сохраняется, даже если закрыть и снова открыть страницу. На общем компьютере удалите текст кнопкой с крестиком после работы.",
    faqQ5: "Чем латиница отличается от новой латиницы?",
    faqA5: "В действующей латинице пишутся Oʻ, Gʻ, Sh, Ch. В новом алфавите вместо них будут Ö, Ğ, Ş, Ç. Новый алфавит вступает в силу 22 апреля 2027 года, до этого документы оформляются на действующей латинице.",
    faqQ6: "Как правильно по-узбекски: kirill, kiril или krill?",
    faqA6: "Правильно — kirill. Часто пишут также kiril и krill, все три слова означают кириллицу.",
    faqQ7: "Что делать, если слово переведено с ошибкой?",
    faqA7: "Если вы нашли ошибку, сообщите о ней в Telegram: @Shohruz_Isroilov. Я обязательно её рассмотрю. Документы и важные письма прошу перечитывать перед отправкой.",


    modalDonateTitle: "Сказать спасибо",
    modalDonateDesc: "Сайт работает бесплатно и без рекламы. Если вы хотите его поддержать, можно перевести любую сумму на карту ниже. Спасибо за внимание!",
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
    faqAskText: "По вопросам, замечаниям и предложениям обращайтесь в Telegram.",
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
    blogSubtitle: "Guides to correct spelling in Uzbek Cyrillic and Latin.",
    blogViewAll: "All articles",
    blogUpdated: "Updated:",
    blogAllPosts: "All articles",
    blogSearchPlaceholder: "Find an article",
    blogRelatedTitle: "Read next",
    blogScriptToggle: "Read it in:",

    faqTitle: "Questions and answers",
    faqAll: "All questions",
    faqQ0: "What is Kirillotin.uz?",
    faqA0: "Kirillotin.uz is a free site that converts Uzbek text and Word, Excel and PowerPoint files from Cyrillic to Latin and back. The new Latin alphabet (Ö, Ğ, Ş, Ç) is supported too. The site was created by Shohruz Isroilov.",
    faqQ1: "How do I use this site?",
    faqA1: "Type your text or paste it. The converted text appears on the right on a computer and below on a phone. Then press “Copy” and paste it where you need it.",
    faqQ2: "Do I have to pay?",
    faqA2: "No, the site is free and no registration is required. If you would like to support it, you can use the “Say thanks” button. This is optional.",
    faqQ3: "Can I convert a Word or Excel file?",
    faqA3: "Yes, and PowerPoint and TXT files as well. Press “Upload a file” and choose your file, then press “Convert” and “Download”. Tables, formulas and pictures stay in place.",
    faqQ4: "Can other people see my text?",
    faqA4: "No. Your text and files are not sent anywhere, and I cannot see them either. Everything is converted on your own phone or computer. Your text is kept even if you close and reopen the page, so on a shared computer please delete it with the X button when you finish.",
    faqQ5: "What is the difference between Latin and New Latin?",
    faqA5: "The current Latin alphabet uses Oʻ, Gʻ, Sh, Ch. In the new alphabet they are replaced by Ö, Ğ, Ş, Ç. The new alphabet takes effect on 22 April 2027. Until then, documents are written in the current Latin alphabet.",
    faqQ6: "Which is correct in Uzbek: kirill, kiril or krill?",
    faqA6: "The correct spelling is kirill. Kiril and krill are also common, and all three mean the Cyrillic script.",
    faqQ7: "What if a word comes out wrong?",
    faqA7: "If you find a mistake, please report it on Telegram: @Shohruz_Isroilov. I will look into it. Please read documents and important letters through before you send them.",


    modalDonateTitle: "Say thanks",
    modalDonateDesc: "The site is free and has no ads. If you would like to support it, you can send any amount to the card below. Thank you!",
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
    faqAskText: "For questions, problems or suggestions, please contact me on Telegram.",
    faqAskButton: "Write on Telegram",
  },
};

/** Questions on the home page, shown to visitors and sent as FAQPage data. */
export function homeFaqs(t: TranslationDict): { q: string; a: string }[] {
  return ([0, 1, 2, 3, 4, 5, 6, 7] as const).map((n) => ({ q: t[`faqQ${n}`], a: t[`faqA${n}`] }));
}
