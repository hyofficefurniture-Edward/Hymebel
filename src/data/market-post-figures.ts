// In-body figures for market-native posts (R3: >=3 body images). Keyed by MarketPost id.
// Captions are written in the post's own market language — never auto-translated.
export type MarketFigure = {
  src: string;
  alt: string;
  caption: string;
  /** insert after sections[afterSection] */
  afterSection: number;
};

export const marketPostFigures: Record<string, MarketFigure[]> = {
  "ofis-hujjatlar-kabineti": [
      {
          "src": "/images/blog/ofis-hujjatlar-kabineti/fig2.webp",
          "afterSection": 0,
          "alt": "Tokcha oraliqlari 350 mm va chuqurligi 450 mm qilib belgilangan hujjatlar kabineti chizmasi o'lchov lentasi bilan tekshirilmoqda",
          "caption": "Fig 2. O'lcham nazorati: tashqi chuqurlik bilan tokcha oraliqlari bitta chizmada birga ko'rsatiladi."
      },
      {
          "src": "/images/blog/ofis-hujjatlar-kabineti/fig3.webp",
          "afterSection": 1,
          "alt": "Fayl qutilari bilan teng to'ldirilgan tokcha va uning mahkamlash tuguni yuk mezoni bo'yicha ko'rsatilgani",
          "caption": "Fig 3. Yuk taqsimoti: og'irlik bitta nuqtaga emas, tokcha bo'ylab teng joylashtiriladi."
      },
      {
          "src": "/images/blog/ofis-hujjatlar-kabineti/fig4.webp",
          "afterSection": 2,
          "alt": "Markaziy kalitli qulf va kodli qulf o'rnatilgan ikki hujjatlar kabineti eshigi yonma-yon solishtirilgan",
          "caption": "Fig 4. Qulf tanlovi: kalitli markaziy mexanizm va kodli boshqaruv turli maxfiylik darajasiga mos keladi."
      },
      {
          "src": "/images/blog/ofis-hujjatlar-kabineti/fig5.webp",
          "afterSection": 3,
          "alt": "Kabinet eshigi to'liq ochilganda oldida 900 mm o'tish joyi o'lchanayotgani va fayl qutisi olinayotgani",
          "caption": "Fig 5. O'tish joyi: o'lchov eshikning ochilgan holatidan boshlanadi va yo'lak kengligi bilan birga tekshiriladi."
      },
      {
          "src": "/images/blog/ofis-hujjatlar-kabineti/fig6.webp",
          "afterSection": 3,
          "alt": "Ofis ma'muri kabinet o'lchami, tokcha yuki va qulf turini o'z ichiga olgan texnik spetsifikatsiya varaqasini tasdiqlashga tayyorlayotgani",
          "caption": "Fig 6. Spetsifikatsiyani tasdiqlash: o'lcham, yuk va qulf turi bitta buyurtma varaqasida jamlanadi."
      }
  ],
  "ofis-mebelini-yangilash": [
    {
      src: "/images/blog/ofis-mebelini-yangilash/fig2.webp",
      afterSection: 0,
      alt: "Keng derazali ochiq ofis: och jigarrang va to'q kulrang saqlash katakchali ikki qator ish stollari, qora to'rli kreslolar va moviy ustun",
      caption: "Fig 2. Inventarizatsiya zonalar bo'yicha yuritiladi: ish joylari, saqlash katakchalari va o'tirish qismlari alohida qayd etiladi.",
    },
    {
      src: "/images/blog/ofis-mebelini-yangilash/fig3.webp",
      afterSection: 1,
      alt: "Oq ko'ylakli xodim qog'oz ro'yxat va qalam bilan qator qator joylashgan och jigarrang hamda to'q kulrang ish stollari orasida turibdi",
      caption: "Fig 3. Ustuvorlikni belgilash buyum bo'yicha holat yozuviga tayanadi: xavfsizlik va asosiy funksiya birinchi navbatda tekshiriladi.",
    },
    {
      src: "/images/blog/ofis-mebelini-yangilash/fig4.webp",
      afterSection: 2,
      alt: "Yorug' ofisda ikki guruh juft ish stoli: och jigarrang ustki qism, to'q kulrang saqlash bo'limi, mato to'siqlar va qora to'rli kreslolar",
      caption: "Fig 4. Bosqichlar ketma-ketligi: har bir qadamning yakun hujjati keyingi bosqich uchun boshlang'ich ma'lumot bo'ladi.",
    },
    {
      src: "/images/blog/ofis-mebelini-yangilash/fig5.webp",
      afterSection: 3,
      alt: "Mebel ko'rgazma zalida oq ustkisli, qora karkasli ish stollari va yorliqlari osilgan g'ildirakli to'rli kreslolar; orqada odamlar silueti",
      caption: "Fig 5. Yangi buyumlar qabul qilinayotganda buyum raqami, komponent kodlari va holat yozuvi inventarizatsiya ro'yxati bilan solishtiriladi.",
    },
    {
      src: "/images/blog/ofis-mebelini-yangilash/fig6.webp",
      afterSection: 4,
      alt: "Yog'och devor va devor tokchasi oldida och jigarrang yig'ilish stoli atrofida qora to'rli kreslolar hamda yumshatilgan qo'ltiqli stullar",
      caption: "Fig 6. Rejani tasdiqlash: inventarizatsiya ro'yxati va ustuvorlik jadvali birga yuborilib, texnik kelishuv va bosqichli yetkazib berish rejasi shakllantiriladi.",
    },
  ],
  "ofis-mebeliga-texnik-xizmat": [
    {
      src: "/images/blog/ofis-mebeliga-texnik-xizmat/fig2.webp",
      afterSection: 0,
      alt: "Ochiq ofisda ekranli ish stollari klasteri: kulrang-yashil panellar, noutbuklar va kulrang kreslolar",
      caption: "Fig 2. Ochiq ofisda qoplangan yuza, metall karkas va mato qoplamali kreslolar bir maydonda turadi: tozalash vositalari material turiga qarab ajratiladi.",
    },
    {
      src: "/images/blog/ofis-mebeliga-texnik-xizmat/fig3.webp",
      afterSection: 1,
      alt: "Kreslo mexanizmi pastdan yaqindan: g'ildiraklar, gazlift ustuni, balandlik dastagi va qo'l tayanchlari",
      caption: "Fig 3. Mexanizmlarni tekshirish ketma-ketligi: kreslo harakati, g'ildiraka yurishi va stol qo'llarining mustahkamligi baholanadi.",
    },
    {
      src: "/images/blog/ofis-mebeliga-texnik-xizmat/fig4.webp",
      afterSection: 2,
      alt: "Boshqaruv xonasi: yog'och ustki qismli stol, kulrang tumba va mato qoplamali kreslolar, orqada ko'k panelli devor",
      caption: "Fig 4. Qaror mezoni: karkas va poydevordagi buzilish almashtirishga, alohida komponent va yuzaki nuqson esa ta'mirlashga yo'naltiriladi.",
    },
    {
      src: "/images/blog/ofis-mebeliga-texnik-xizmat/fig5.webp",
      afterSection: 3,
      alt: "Xodim yog'och ustki qismli stol yonida turib qog'oz varaqlarga yozmoqda, yonida qora kreslo",
      caption: "Fig 5. Parvarosh rejasi mebel raqami, tekshiruv sanasi va bajarilgan chora bo'yicha yuritiladi.",
    },
    {
      src: "/images/blog/ofis-mebeliga-texnik-xizmat/fig6.webp",
      afterSection: 4,
      alt: "Xodim stol ustidagi planshetga yozmoqda; yonida to'r chizma, shtrix-kodli yorliqlar va oq kabellar",
      caption: "Fig 6. So'rov tayyorlash: mebel ro'yxati, material va komponent kodlari tekshiruv qamrovini aniqlash uchun birga yuboriladi.",
    },
  ],
  "konferentsiya-stoli-olchamlari": [
    {
      src: "/images/blog/konferentsiya-stoli-olchamlari/fig2.webp",
      afterSection: 0,
      alt: "Floor plan of a meeting room: long table, chairs around it and free aisles at both ends",
      caption: "Fig 2. Rejada stol atrofidagi yo'laklar ko'rinadi: stullar surilishi uchun qo'shimcha joy hisobga olinadi.",
    },
    {
      src: "/images/blog/konferentsiya-stoli-olchamlari/fig3.webp",
      afterSection: 1,
      alt: "Small meeting room with a rectangular table and chairs arranged around it",
      caption: "Fig 3. 6–8 kishilik xonada 240–280 cm uzunlikdagi stol bosh va yon yo'laklarni saqlaydi.",
    },
    {
      src: "/images/blog/konferentsiya-stoli-olchamlari/fig4.webp",
      afterSection: 2,
      alt: "Corner of a conference table: rounded edge, cable port and metal leg frame",
      caption: "Fig 4. Yumaloq uch yo'lakdan o'tayotganlar uchun xavfsiz, kabel o'tkazgichi esa stol usti jihozlarini tartibga soladi.",
    },
    {
      src: "/images/blog/konferentsiya-stoli-olchamlari/fig5.webp",
      afterSection: 3,
      alt: "Long wooden meeting table with grey mesh chairs evenly spaced in a bright room with a slatted wood wall",
      caption: "Fig 5. Stullar bir tekis joylashganda har bir ishtirokchiga 60–75 cm oraliq to'g'ri keladi.",
    },
    {
      src: "/images/blog/konferentsiya-stoli-olchamlari/fig6.webp",
      afterSection: 4,
      alt: "Bright meeting room with a long wooden conference table and chairs around it",
      caption: "Fig 6. Yog'och stol atrofida 8–10 o'rin joylashadi; sig'im stol uzunligi va yo'lak kengligiga bog'liq.",
    },
  ],
  "ofis-mebeli-turlari": [
    {
      src: "/images/blog/ofis-mebeli-turlari/fig2.webp",
      afterSection: 0,
      alt: "Work desks arranged in an open-plan office zone with task chairs and storage units along the wall",
      caption: "Fig 2. Ish zonasi va saqlash zonasining yonma-yon joylashishi: har guruh o'z vazifasini alohida bajaradi.",
    },
    {
      src: "/images/blog/ofis-mebeli-turlari/fig3.webp",
      afterSection: 1,
      alt: "Corner workstation with computer, documents and task chair in a private office room",
      caption: "Fig 3. Burchakli ish stoli ikki tomonlama ish maydonini tashkil qiladi va yakka xona uchun mos keladi.",
    },
    {
      src: "/images/blog/ofis-mebeli-turlari/fig4.webp",
      afterSection: 2,
      alt: "Three office chair types compared: task chair, executive chair and meeting chair in a showroom",
      caption: "Fig 4. Uch kreslo turi va ularning qo'llanilishi: o'tirish vaqti va tayanch xususiyati farq qiladi.",
    },
    {
      src: "/images/blog/ofis-mebeli-turlari/fig5.webp",
      afterSection: 3,
      alt: "Open shelving, closed cabinets and archive units arranged along an office wall",
      caption: "Fig 5. Saqlash tizimlarining uch turi: ochiq javon, yopiq shkaf va arxiv qutilari bir zonada.",
    },
    {
      src: "/images/blog/ofis-mebeli-turlari/fig6.webp",
      afterSection: 4,
      alt: "Conference room with a long rectangular meeting table, chairs and presentation screen",
      caption: "Fig 6. Konferensiya zali: to'g'ri burchakli stol, stullar va taqdimot uskunalari birgalikda ishlaydi.",
    },
  ],
  "ofis-kreslosi": [
    {
      src: "/images/blog/bel360-uz-hero.webp",
      afterSection: 0,
      alt: "Yig'ilgan ofis kreslosi va stol namunasi ish joyida o'lchov lentasi bilan tekshirilmoqda",
      caption: "Fig 1. Namuna ish joyida o'rindiq balandligi 450–550 mm va stol osti bo'shligi kamida 650 mm o'rnatish oldidan solishtiriladi.",
    },
    {
      src: "/images/blog/bel360-uz-s2.webp",
      afterSection: 0,
      alt: "O'tirgan xodimning tirsagi va stol usti o'rtasidagi parallel holat yon tomondan ko'rinish",
      caption: "Fig 2. Tirsak stol ustiga parallel tushganda o'rindiq balandligi tanlangan hisoblanadi; son bilan o'lchash yetarli emas.",
    },
    {
      src: "/images/blog/bel360-uz-s3.webp",
      afterSection: 1,
      alt: "Stol osti bo'shligi o'rindiq ustidan tizzagacha o'lchanayotgan yon ko'rinish",
      caption: "Fig 3. Bo'shliq kamida 650 mm qilib olinadi; o'lchov tayyor pol va stol usti qalinligi hisobga olingan holda amalga oshiriladi.",
    },
    {
      src: "/images/blog/bel360-uz-s4.webp",
      afterSection: 2,
      alt: "Bel tayanchi va o'rindiq chuqurligi sozlanayotgan ofis kreslosi detali",
      caption: "Fig 4. Avval o'rindiq chuqurligi, keyin bel tayanchi o'rnatiladi; ikki sozlash bir-birini to'ldiradi.",
    },
    {
      src: "/images/blog/bel360-uz-s5.webp",
      afterSection: 3,
      alt: "Ish joyi rejasi: kreslo stol ostiga surilgan, yon yo'lak va tizza bo'shligi belgilangan",
      caption: "Fig 5. Masofa kreslo surilgan holda tekshiriladi; bo'sh chizmada bu farq ko'rinmaydi.",
    },
    {
      src: "/images/blog/bel360-uz-s6.webp",
      afterSection: 4,
      alt: "Namuna ofisda o'rindiq balandligi, bo'shliq va bel tayanchini yakuniy tekshirish",
      caption: "Fig 6. O'lchovlar yozma jadvalga ko'chiriladi; keyingi ish joylarida faqat xodim balandligi o'zgaradi.",
    },
  ],
  "ofis-mebeli-byudjeti": [
    {
      src: "/images/blog/bel371-uz-hero.webp",
      afterSection: 0,
      alt: "Ofis mebeli byudjeti rejalashtirish: stolda daftar, kalkulyator va material namunalari, yuqoridan ko‘rinish",
      caption: "Fig 1. Xarajat satrlari yozilgan daftar bir ish o‘rni hisobi bilan yonma-yon turadi; taklif yopiq summadan ochiladi.",
    },
    {
      src: "/images/blog/bel371-uz-s2.webp",
      afterSection: 1,
      alt: "Ofis stoli va kreslosi uchun tablero, metall hamda qoplama namunalari yonma-yon joylashtirilgan",
      caption: "Fig 2. Bir xil o‘lchamli ikki model material farqi bilan turli narx beradi; o‘lcham hal qiluvchi omil emas.",
    },
    {
      src: "/images/blog/bel371-uz-s3.webp",
      afterSection: 2,
      alt: "Byudjet satrlari va ish o‘rinlari soni yozilgan daftar, kalkulyator yonida",
      caption: "Fig 3. Bo‘lish amali har bir ish joyiga to‘g‘ri keladigan xarajatni ko‘rsatadi, umumiy summani emas.",
    },
    {
      src: "/images/blog/bel371-uz-s4.webp",
      afterSection: 3,
      alt: "Yig‘ilayotgan ish stoli va o‘rnatish asboblari ofis xonasida, pol va yo‘lak o‘lchanayotgan holat",
      caption: "Fig 4. Yig‘ish bahosi chizmaga emas, joydagi yo‘lak va ish sharoitiga qarab aniqlanadi.",
    },
    {
      src: "/images/blog/bel371-uz-s5.webp",
      afterSection: 4,
      alt: "Material namunalari va narx satrlari yozilgan varaq yonma-yon, tugatish tanlovi ko‘rib chiqilayotgan holat",
      caption: "Fig 5. Tugatish va o‘lcham tanlovi material hamda mehnat satrini bir vaqtda o‘zgartiradi.",
    },
    {
      src: "/images/blog/bel371-uz-s6.webp",
      afterSection: 4,
      alt: "Zamonaviy ochiq rejali ofisda ish joylari tabiiy yorug‘likda, yakuniy reja tekshirilayotgan holat",
      caption: "Fig 6. Yakuniy jadval tasdiqlangandan keyingina buyurtma beriladi; nazorat xarid oldidan tugaydi.",
    },
  ],
  "oquvchilar-partasi-olchamlari": [
    {
      src: "/images/blog/bel349-uz-hero.webp",
      afterSection: 0,
      alt: "Ikki kishilik o'quvchilar partalari va o'rindiqlari joylashtirilgan namuna sinf xonasi",
      caption: "Fig 1. Namuna sinf: parta kengligi 1200–1400 mm va qator orasi 600 mm o'rnatish oldidan joyida tekshiriladi.",
    },
    {
      src: "/images/blog/bel349-uz-s2.webp",
      afterSection: 0,
      alt: "Metro bilan o'lchanayotgan 1200 mm ikki kishilik maktab partasi",
      caption: "Fig 2. Jadvaldagi kenglik ish turi bilan solishtiriladi: yozish va kitob bir vaqtda bo'lsa, chuqurlik ham oshadi.",
    },
    {
      src: "/images/blog/bel349-uz-s3.webp",
      afterSection: 1,
      alt: "Boshlang'ich va yuqori sinf o'quvchilari uchun turli balandlikdagi parta va o'rindiqlar namunasi",
      caption: "Fig 3. Balandlik farqi parta bilan o'rindiq juftligida ko'rinadi; faqat parta o'lchami o'zgartirilmaydi.",
    },
    {
      src: "/images/blog/bel349-uz-s4.webp",
      afterSection: 2,
      alt: "Sinf rejasi: qator orasi 600 mm va doskadan birinchi qatorgacha 2000 mm belgilangan",
      caption: "Fig 4. Qator orasi o'rindiq surilgan holda o'lchanadi; bo'sh chizmada bu farq ko'rinmaydi.",
    },
    {
      src: "/images/blog/bel349-uz-s5.webp",
      afterSection: 3,
      alt: "Namuna sinfda parta soni, qator orasi va doska masofasini yakuniy tekshirish",
      caption: "Fig 5. Hisoblash natijasi namuna sinfda tasdiqlanadi; keyin qiymatlar barcha sinflarga ko'chiriladi.",
    },
    {
      src: "/images/blog/bel349-uz-s6.webp",
      afterSection: 3,
      alt: "To'rt qatorli sinf: partalar tekislangan, yo'lak va doska oldidagi zona ochiq qolgan",
      caption: "Fig 6. Yo'lak va doska zonasi ochiq qolganda parta soni haqiqatan ishlaydi.",
    },
  ],
  "ish-stoli-olchamlari": [
    {
      src: "/images/blog/ish-stoli-spec-fig1.webp",
      afterSection: 0,
      alt: "Ikki monitor va kabel kanali bilan jihozlangan 1600 mm ish stoli",
      caption: "Jadvaldagi kenglik ish turi bilan solishtiriladi: monitor ko'p bo'lsa, kenglik ham oshadi.",
    },
    {
      src: "/images/blog/ish-stoli-spec-fig2.webp",
      afterSection: 1,
      alt: "Yozish joyi va monitor uchun ajratilgan 700 mm chuqurlikdagi ish stoli",
      caption: "Toza chuqurlik kabel kanali hisobiga kamayadi; chizmada ikkala o'lcham ham ko'rsatiladi.",
    },
    {
      src: "/images/blog/ish-stoli-spec-fig3.webp",
      afterSection: 2,
      alt: "Ofis rejasi: stol orqasida 900 mm yo'lak va shkaf eshigining ochilish joyi",
      caption: "Yo'lak shkaf eshigi ochiq holda o'lchanadi; bo'sh chizmada bu farq ko'rinmaydi.",
    },
    {
      src: "/images/blog/ish-stoli-spec-fig4.webp",
      afterSection: 3,
      alt: "Ish stoli qirrasining yopilishi va stol ostidagi kabel kanali yaqindan",
      caption: "Mustahkamlik uch qarorda: qoplama turi, qirra ishlovi va kabel joyi.",
    },
    {
      src: "/images/blog/ish-stoli-spec-fig5.webp",
      afterSection: 4,
      alt: "Namuna ofis joyida o'rnatilgan ish stoli va yakuniy o'lchov",
      caption: "Qabuldan oldin namuna joyda yakuniy nazorat.",
    },
  ],
  "mehmonxona-toshagi-olchamlar": [
    {
      src: "/images/blog/toshagi-spec-fig1.webp",
      afterSection: 0,
      alt: "Xona maydoni bo'yicha to'shak tanlash sxemasi: 160 × 200 cm va 180 × 200 cm mehmonxona to'shaklari xona maydoni jadvali bilan",
      caption: "Jadvaldagi maydon oralig'i bilan solishtiriladi: maydon kamaysa kenglik ham kamayadi.",
    },
    {
      src: "/images/blog/toshagi-spec-fig2.webp",
      afterSection: 1,
      alt: "Boshlik yaqindan: yumshoq to'qima va shaklli chetlar bilan mehmonxona to'shagi",
      caption: "Boshlik balandligi odatda 60–80 cm oralig'ida tanlanadi.",
    },
    {
      src: "/images/blog/toshagi-spec-fig3.webp",
      afterSection: 2,
      alt: "To'shak atrofida tumbalar va o'tish bo'sh joyi bilan yotoq xona",
      caption: "To'shak yon tomonida odatda 60–70 sm o'tish masofasi qoldiriladi.",
    },
    {
      src: "/images/blog/toshagi-spec-fig4.webp",
      afterSection: 3,
      alt: "Mehmonxona to'shagi karkasi yaqindan: qattiq yog'och karkas, almashtiriladigan boshlik paneli va yuqori siklli mato",
      caption: "Mustahkamlik uchta qarorda: karkas materiali, panel almashtirish va mato sikli.",
    },
    {
      src: "/images/blog/toshagi-spec-fig5.webp",
      afterSection: 4,
      alt: "Namuna xonada o'rnatilgan mehmonxona to'shagi",
      caption: "Qabuldan oldin namuna xonada yakuniy tekshiruv.",
    },
  ],
  "mehmonxona-shkafi": [
    {
      src: "/images/blog/wardrobe-spec-fig1.webp",
      afterSection: 0,
      alt: "Ochilgan shkaf korpusi: yon panel qalinligi, orqa panel bo'shlig'i va plint ko'rinadi",
      caption: "Kesim: 600 mm tashqi korpus, 18 mm yon panel va 8 mm orqa paneldan keyin 555 mm foydali chuqurlik qoladi.",
    },
    {
      src: "/images/blog/wardrobe-spec-fig2.webp",
      afterSection: 1,
      alt: "Ikki qavatli osma zona: pastki va yuqori ilgich simlari orasidagi masofa",
      caption: "Ikki qavatli yechim: pastki sim 950–1000 mm, yuqori sim 1950–2000 mm, orasida 30 mm polka.",
    },
    {
      src: "/images/blog/wardrobe-spec-fig3.webp",
      afterSection: 2,
      alt: "Shkaf ichidagi seyf uyasi va chamadon uchun tokcha, o'lcham belgilari bilan",
      caption: "Seyf uyasi 900–1200 mm balandlikda, chamadon tokchasi 450–500 mm da; ikkalasi bitta vertikal ustunda.",
    },
    {
      src: "/images/blog/wardrobe-spec-fig4.webp",
      afterSection: 3,
      alt: "Yopiq eshikli shkaf modullari: 1200 mm modul ketma-ketligi",
      caption: "Modul kengligi 1200 mm bo'lsa, ichki bo'linish osma, polka va tortmaga bo'linadi.",
    },
    {
      src: "/images/blog/wardrobe-spec-fig5.webp",
      afterSection: 4,
      alt: "Sirg'aluvchi eshik relslari va yumshoq yopilish mexanizmi yirik planda",
      caption: "Ikki relsli tizim: umumiy chuqurlik 650–700 mm, panel og'irligi 20–30 kg, yumshoq yopilish majburiy.",
    },
  ],
  "mehmonxona-mebeli-parvarishi": [
    {
      src: "/images/blog/hotel-maintenance-fig1.webp",
      afterSection: 1,
      alt: "Chapa qirrasi va mato yuzasining yonma-yon ko'rinishi, chang qatlami bilan",
      caption: "Chang qirrada va mato tolasida to'planadi: quruq latta uni yuzaga yoyadi, changyutgich olib tashlaydi.",
    },
    {
      src: "/images/blog/hotel-maintenance-fig2.webp",
      afterSection: 2,
      alt: "Chapa yuzani tozalash uchun mikrofiber latta, changyutgich va neytral sovun",
      caption: "Uch qadam: quruq chang, siqilgan nam latta, quruq latta. Suv yuzada qolmasligi kerak.",
    },
    {
      src: "/images/blog/hotel-maintenance-fig3.webp",
      afterSection: 3,
      alt: "Mehmonxona xonasida choyshab va yostiqlarni tuzatayotgan xodim: mato yuzalar har kuni ko'zdan kechiriladi",
      caption: "Mato va teri yuzalar har kuni ko'zdan kechiriladi: dog' paydo bo'lsa, mahalliy tozalash darhol boshlanadi.",
    },
    {
      src: "/images/blog/hotel-maintenance-fig4.webp",
      afterSection: 4,
      alt: "Lobbi va restoran mebellari: chang chastotasi yuqori bo'lgan hudud",
      caption: "Lobbi va restoranda chastota yuqori, vosita bir xil qoladi: neytral, spirtsiz, quritish bilan.",
    },
    {
      src: "/images/blog/hotel-maintenance-fig5.webp",
      afterSection: 5,
      alt: "Xodim uchun bir varaqli parvarish ko'rsatmasi va tozalash qaydnomasi",
      caption: "Ko'rsatma bir varaqda: material, vosita, suyultirish, davriylik va taqiqlangan vositalar.",
    },
  ],
  "hotel-furniture-technical-brief-uzbekistan": [
    {
      src: "/images/blog/tech-brief-fig1.webp",
      afterSection: 1,
      alt: "Mehmonxonadagi to'liq xona to'plami: yumshoq tagkarali krovat, ikki tumba, yozuv stoli va stul, kiyim shkafi va bagaj skamyasi",
      caption:
        "1-rasm. Xona to'plami — texnik topshiriqning asosiy birligi: bir xonadagi barcha buyumlar bir qatorda, bir uslubda va bir joyda yetkaziladigan bo'lak sifatida yoziladi.",
    },
    {
      src: "/images/blog/tech-brief-fig2.webp",
      afterSection: 2,
      alt: "Mehmonxona devorida o'lchash lentesi: tumba va devorga osilgan tagkaraning o'rnatish balandligi o'lchanmoqda",
      caption:
        "2-rasm. O'lchamlar uch o'qda va o'rnatish balandligi bilan yoziladi: devorga mahkamlanadigan buyumlar uchun balandlik topshiriqda alohida qator bo'ladi.",
    },
    {
      src: "/images/blog/tech-brief-fig3.webp",
      afterSection: 3,
      alt: "Mebel materiallari namunalari: mato namunasi, teri namunasi, yong'oq plitalari va latun plita, bo'sh namuna yorliqlari hamda kattalashtirgich bilan",
      caption:
        "3-rasm. Material va namuna mezoni: har bir material uchun tasdiqlangan namuna saqlanadi, qabul paytida aynan shu namuna bilan solishtiriladi.",
    },
  ],
  "mehmonxona-mebeli-kafolati": [
    {
      src: "/images/blog/warranty-fig1.webp",
      afterSection: 1,
      alt: "Mebel nuqsonini suratga olish va dalolatnoma tuzish",
      caption: "Nuqson yaqin planda o'lchov bilan birga suratga olinadi.",
    },
    {
      src: "/images/blog/warranty-fig2.webp",
      afterSection: 2,
      alt: "Almashtirish talab qilinadigan mebel nuqsonini baholash",
      caption: "Karkas va xavfsizlikka ta'sir qiluvchi nuqson almashtirish uchun asos bo'ladi.",
    },
    {
      src: "/images/blog/warranty-fig3.webp",
      afterSection: 3,
      alt: "Mehmonxona mebeli furniturasini joyida tuzatish",
      caption: "Almashtiriladigan qismlar joyida tuzatiladi, karkas nuqsoni esa boshqacha baholanadi.",
    },
    {
      src: "/images/blog/warranty-fig4.webp",
      afterSection: 4,
      alt: "Kafolat da'vosi ro'yxati va javob muddatlarini nazorat qilish",
      caption: "Har bir da'vo xona va partiya raqami bilan yagona ro'yxatda yuritiladi.",
    },
    {
      src: "/images/blog/warranty-fig5.webp",
      afterSection: 5,
      alt: "Kafolat shartlari va muvofiqlik hujjatlarini tekshirish",
      caption: "Shartnoma shartlari va muvofiqlik hujjatlari birgalikda tekshiriladi.",
    },
  ],
};
