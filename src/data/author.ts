/**
 * Author registry for Hymebel (Central Asia, kk/uz/mn/ru/en).
 * Role-based persona: bio states function and market scope only — no invented
 * project counts, years of experience, or delivery claims (compliance rule).
 */
export type AuthorLang = "kk" | "uz" | "mn" | "ru" | "en";

export const author = {
  slug: "aigerim-nurlanova",
  name: "Aigerim Nurlanova",
  nameLocal: {
    kk: "Айгерим Нұрланова",
    uz: "Aigerim Nurlanova",
    mn: "Айгерим Нурланова",
    ru: "Айгерим Нурланова",
    en: "Aigerim Nurlanova",
  } as Record<AuthorLang, string>,
  role: {
    kk: "Жиһаз жобасы бойынша кеңесші | Орталық Азия нарығы",
    uz: "Mebel loyihasi bo'yicha maslahatchi | Markaziy Osiyo bozori",
    mn: "Тавилгын төслийн зөвлөх | Төв Азийн зах зээл",
    ru: "Консультант по мебельным проектам | Рынок Центральной Азии",
    en: "Furniture Project Advisor | Central Asia",
  } as Record<AuthorLang, string>,
  bio: {
    kk: "Айгерим Нұрланова — Hongye Furniture Group компаниясының Орталық Азия нарығы бойынша жиһаз жобасы кеңесшісі. Ол қонақ үй, оқу және кеңсе жиһазының техникалық сипаттамаларымен жұмыс істейді: өлшемдер, материалдар, қаптама және жеткізу құжаттары. Әр мақаладағы сандар жоспарлау үшін берілген анықтама болып табылады және жоба құжатымен қайта тексеріледі.",
    uz: "Aigerim Nurlanova — Hongye Furniture Group kompaniyasining Markaziy Osiyo bozori bo'yicha mebel loyihasi maslahatchisi. U mehmonxona, ta'lim va ofis mebellarining texnik xususiyatlari bilan ishlaydi: o'lchamlar, materiallar, qadoqlash va yetkazib berish hujjatlari. Har bir maqoladagi raqamlar rejalashtirish uchun ma'lumotnoma bo'lib, loyiha hujjati bilan qayta tekshiriladi.",
    mn: "Айгерим Нурланова — Hongye Furniture Group компанийн Төв Азийн зах зээлийн тавилгын төслийн зөвлөх. Тэрээр зочид буудал, боловсрол, оффисын тавилгын техникийн үзүүлэлттэй ажилладаг: хэмжээ, материал, сав баглаа боодол, нийлүүлэлтийн баримт бичиг. Нийтлэл бүрийн тоо нь төлөвлөлтийн лавлагаа бөгөөд төслийн баримт бичигтэй дахин тулгагдана.",
    ru: "Айгерим Нурланова — консультант по мебельным проектам для рынка Центральной Азии в Hongye Furniture Group. Она работает с техническими характеристиками мебели для гостиниц, учебных заведений и офисов: размерами, материалами, упаковкой и документами поставки. Каждая цифра в статье — ориентир для планирования, который перепроверяется по документам проекта.",
    en: "Aigerim Nurlanova is a Furniture Project Advisor for the Central Asia market at Hongye Furniture Group. She works on technical specification for hotel, education and office furniture: dimensions, materials, packing and supply documents. Every figure published in a guide is a planning reference and is re-checked against the project file.",
  } as Record<AuthorLang, string>,
  knowsAbout: {
    kk: ["Қонақ үй жиһазы", "Оқу мекемелерінің жиһазы", "Техникалық сипаттама", "Орталық Азия нарығы"],
    uz: ["Mehmonxona mebellari", "Ta'lim muassasalari mebellari", "Texnik spetsifikatsiya", "Markaziy Osiyo bozori"],
    mn: ["Зочид буудлын тавилга", "Боловсролын байгууллагын тавилга", "Техникийн үзүүлэлт", "Төв Азийн зах зээл"],
    ru: ["Мебель для гостиниц", "Мебель для учебных заведений", "Техническая спецификация", "Рынок Центральной Азии"],
    en: ["Hotel furniture", "Education furniture", "Technical specification", "Central Asia market"],
  } as Record<AuthorLang, string[]>,
  linkedin: "https://linkedin.com/in/aigerim-nurlanova-hongye-furniture",
  pageSlug: "author/aigerim-nurlanova",
};

export const bylineLabel: Record<AuthorLang, string> = {
  kk: "Авторы",
  uz: "Muallif",
  mn: "Зохиогч",
  ru: "Автор",
  en: "By",
};

export const aboutLabel: Record<AuthorLang, string> = {
  kk: "Автор туралы",
  uz: "Muallif haqida",
  mn: "Зохиогчийн тухай",
  ru: "Об авторе",
  en: "About the author",
};

export const publishedLabel: Record<AuthorLang, string> = {
  kk: "Жарияланды",
  uz: "E'lon qilindi",
  mn: "Нийтэлсэн",
  ru: "Опубликовано",
  en: "Published",
};

const MONTHS: Record<AuthorLang, string[]> = {
  kk: ["қаңтар","ақпан","наурыз","сәуір","мамыр","маусым","шілде","тамыз","қыркүйек","қазан","қараша","желтоқсан"],
  uz: ["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"],
  mn: ["1-р сар","2-р сар","3-р сар","4-р сар","5-р сар","6-р сар","7-р сар","8-р сар","9-р сар","10-р сар","11-р сар","12-р сар"],
  ru: ["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],
  en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
};

export function formatDate(iso: string, lang: AuthorLang): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS[lang][m - 1]} ${y}`;
}
