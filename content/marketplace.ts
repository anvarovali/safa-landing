import { NicheContent } from "./types";

export const marketplaceContent: NicheContent = {
  niche: "marketplace",
  slug: "marketplace",
  metaTitle: "SAFA — Marketplace sotuvchilar uchun AI rasm tayyorlash kursi",
  metaDescription: "Uzum, Yandex, Wildberries uchun professional mahsulot rasmlari va infografika — 99,000 so'mga, 2 daqiqada.",
  hero: {
    preHeadline: "Uzum, Yandex, Wildberries sotuvchilar uchun",
    headline: "QANDAY QILIB ATIGI 2 DAQIQADA UZUM, YANDEX, WILDBERRIES UCHUN SOTUVCHI INFOGRAFIKA TAYYORLASh MUMKIN?",
    headlinePart1: "QANDAY QILIB ATIGI 2 DAQIQADA UZUM, YANDEX, WILDBERRIES UCHUN SOTUVCHI INFOGRAFIKA TAYYORLASh MUMKIN?",
    headlineHighlights: ["2 daqiqada", "SOTUVCHI INFOGRAFIKA"],
    headlinePart2: "99,000 so'mga hammasini o'zingiz 2 daqiqada qila olasiz",
    headlinePart2Highlights: ["99,000 so'mga", "2 daqiqada"],
    subHeadline: "Oddiy telefondan. Hech qanday texnik bilim shart emas.",
    ctaText: "Menejerga yozish",
    ctaLink: "#",
    platformLogos: [
      { name: "Uzum Market", src: "/logos/uzum.png", width: 120, height: 32 },
      { name: "Yandex Market", src: "/logos/yandex.png", width: 120, height: 32 },
      { name: "Wildberries", src: "/logos/wildberries.png", width: 120, height: 32 },
      { name: "OZON", src: "/logos/ozon.png", width: 120, height: 32 },
    ],
  },
  costIntro: {
    headline: "Har bir tovar uchun professional rasm tayyorlash qanchaga tushadi?",
    points: [
      { label: "Fotografga bersangiz", detail: "500,000 so'm, faqat oddiy rasm, infografika yo'q." },
      { label: "Dizaynerga bersangiz", detail: "50,000 dan 300,000 so'mgacha, 1-2 kun kutish." },
      { label: "Canvada o'zingiz qilsangiz", detail: "bitta rasmga yarim soat, 50 ta tovar uchun butun hafta." },
      { label: "SMM chiga bersangiz", detail: "oyiga 300-500 dollar." },
    ],
    closingLine: "50 ta tovaringiz bor — hisoblab ko'ring. Bu pul har oy ketadi.",
  },
  problem: {
    headline: "Shu xarajatlarni ko'rib ko'pchilik nima qiladi?",
    points: [
      { text: "Telefondan rasm oladi — marketplace bloklaydi yoki eng pastga tushiradi.", dangerWords: ["bloklaydi", "pastga tushiradi"] },
      { text: "Canva shablonini ishlatadi — o'sha shablon minglab boshqa sotuvchida ham bor, xaridor farqlamaydi, infografika yo'q.", dangerWords: ["minglab boshqa sotuvchida", "farqlamaydi"] },
    ],
  },
  solution: {
    headline: "SAFA — suniy intellekt dastur",
    steps: "Telegramga mahsulot rasmini tashlang — 2 daqiqada oq fon qo'yiladi, marketplace o'lchamlari yoziladi, professional infografika chiqadi. Hech narsa o'zgartirishingiz shart emas. To'g'ridan to'g'ri marketplace ga yuklash uchun tayyor!",
    boldWords: ["Telegramga", "2 daqiqada", "professional", "tayyor"],
    benefitLines: [
      "Oddiy telefondan ishlaydi.",
      "Ingliz tili kerak emas.",
      "Hech qanday texnik bilim shart emas.",
    ],
  },
  comparisonTable: {
    columns: ["Fotograf", "Dizayner", "Canva", "SMM chi", "SAFA"],
    rows: [
      {
        label: "Narx",
        cells: [
          { value: "500,000 so'm", sentiment: "negative" },
          { value: "50\u2013300k so'm", sentiment: "negative" },
          { value: "Bepul (vaqt)", sentiment: "neutral" },
          { value: "300\u2013500$/oy", sentiment: "negative" },
          { value: "99,000 so'm \u2014 bir marta", isHighlighted: true, sentiment: "positive" },
        ],
      },
      {
        label: "Vaqt",
        cells: [
          { value: "1 kun", sentiment: "negative" },
          { value: "1\u20132 kun", sentiment: "negative" },
          { value: "30\u201360 daqiqa", sentiment: "neutral" },
          { value: "Kutish", sentiment: "negative" },
          { value: "2 daqiqa", isHighlighted: true, sentiment: "positive" },
        ],
      },
      {
        label: "Infografika",
        cells: [
          { value: "Yo'q", sentiment: "negative" },
          { value: "Ba'zan", sentiment: "neutral" },
          { value: "Yaxshi emas", sentiment: "negative" },
          { value: "Har xil", sentiment: "neutral" },
          { value: "Har doim ideal tayyor", isHighlighted: true, sentiment: "positive" },
        ],
      },
      {
        label: "50 ta tovar",
        cells: [
          { value: "25 mln so'm", sentiment: "negative" },
          { value: "2.5\u201315 mln", sentiment: "negative" },
          { value: "25\u201350 soat", sentiment: "negative" },
          { value: "Har oy 300$+", sentiment: "negative" },
          { value: "3,000 so'm har bir rasm", isHighlighted: true, sentiment: "positive" },
        ],
      },
    ],
  },
  curriculum: {
    headline: "Kursda nima o'rganasiz",
    items: [
      "Marketplace standarti uchun professional rasm \u2014 Uzum, Yandex, Wildberries, Ozon",
      "Infografika \u2014 o'lchamlar, xususiyatlar, material, brend rangi",
      "50 ta tovar uchun rasmni 1 kunda tayyorlash",
      "Har yangi tovar kelganda 2 daqiqada tayyor",
      "Bepul usullar ham o'rgatiladi \u2014 xarajatsiz boshlash mumkin",
    ],
  },
  testimonials: {
    headline: "Mijozlar fikri",
    items: [],
  },
  offer: {
    headline: "Sizga nima olasiz",
    items: [
      "Marketplace rasmlari moduli \u2014 Uzum, Yandex, Wildberries, Ozon",
      "Infografika moduli \u2014 o'lchamlar, xususiyatlar, brend rangi",
      "Tayyor promptlar paketi \u2014 hech narsa yozmasdan ishlaydi",
      "Yopiq guruh \u2014 savol-javob, yangi darslar",
      "Bir marta to'lov \u2014 muddatsiz kirish",
    ],
    originalPrice: "450,000 so'm",
    discountPercent: "80%",
    finalPrice: "99,000 so'm",
    pricingTiers: [
      { badge: "HOZIR", label: "Chegirmali narx", price: "99,000 so'm", variant: "highlighted" },
      { badge: "KEYINGI", label: "Keyingi narx", price: "199,000 so'm", variant: "muted", note: "Tez kunda" },
      { badge: "ASLIDA", label: "Asl narx", price: "450,000 so'm", variant: "strikethrough" },
    ],
  },
  urgency: {
    currentPrice: "99,000 so'm",
    spotsLeft: "Dastlabki 50 ta a'zo uchun",
    nextPrice: "199,000 so'm",
  },
  cta: {
    buttonText: "Menejerga yozish",
    subText: "Savollaringiz bo'lsa \u2014 menejer javob beradi. To'lovdan keyin 5 daqiqada guruhga qo'shilasiz.",
    link: "#",
  },
  faq: {
    headline: "Ko'p beriladigan savollar",
    items: [
      { question: "Bu obunami yoki bir martalik to'lov?", answer: "Bir martalik. 99,000 so'm to'laysiz \u2014 guruhga cheksiz muddat dostup olasiz!" },
      { question: "Buni qilish qiyinmi?", answer: "Yo'q. Telegram'da rasm yuborishni bilsangiz \u2014 kifoya." },
      { question: "Platformalar pullikmi?", answer: "Ha, ba'zilari. Lekin 1 ta rasm atigi 3,000 so'mga chiqadi. Bepul usullar ham o'rgatiladi." },
      { question: "Natija qachon ko'rinadi?", answer: "2\u20133 ta dars ko'rib, o'sha kunni o'zida ishlay boshlaysiz." },
      { question: "Faqat Uzum uchunmi?", answer: "Yo'q. Yandex, Wildberries, Ozon, Instagram \u2014 hammasi uchun." },
    ],
  },
};
