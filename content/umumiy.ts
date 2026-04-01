import { NicheContent } from "./types";

export const umumiyContent: NicheContent = {
  niche: "umumiy",
  slug: "umumiy",
  metaTitle: "SAFA — Onlayn sotuvchilar uchun AI rasm tayyorlash kursi",
  metaDescription: "Instagram, Telegram, Uzum, Wildberries uchun professional mahsulot rasmlari — 99,000 so'mga, 2 daqiqada.",
  hero: {
    preHeadline: "Onlineda mahsulot sotyapsizmi?",
    headline: "QANDAY QILIB ATIGI 2 DAQIQADA INSTAGRAM VA TELEGRAM UCHUN SOTUVCHI RASM TAYYORLASh MUMKIN?",
    headlinePart1: "QANDAY QILIB ATIGI 2 DAQIQADA INSTAGRAM VA TELEGRAM UCHUN SOTUVCHI RASM TAYYORLASh MUMKIN?",
    headlineHighlights: ["2 daqiqada", "SOTUVCHI RASM"],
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
  categorySelector: {
    question: "Nima mahsulot sotasiz?",
    categories: ["Aksesuar", "Elektronika", "Kosmetika", "Uy jihozlari", "Kiyim", "Oziq-ovqat", "Bolalar tovarlari", "Boshqa"],
    closingLine: "Hammasi uchun ishlaydi.",
  },
  costIntro: {
    headline: "Professional kontent tayyorlash qanchaga tushadi?",
    points: [
      { label: "Fotografga bersangiz", detail: "300,000\u2013500,000 so'm, faqat oddiy rasm." },
      { label: "Dizaynerga bersangiz", detail: "50,000\u2013300,000 so'm, 1\u20132 kun kutish." },
      { label: "SMM chiga bersangiz", detail: "oyiga 300\u2013500 dollar yoki 3,000,000 so'm." },
    ],
    closingLine: "Kuniga 3 ta post kerak \u2014 hisoblab ko'ring. Bu vaqt va pul har kuni ketadi.",
  },
  problem: {
    headline: "Shu xarajatlarni ko'rib ko'pchilik nima qiladi?",
    points: [
      { text: "Telefondan oddiy rasm oladi \u2014 professional ko'rinmaydi, xaridor ishonmaydi.", dangerWords: ["professional ko'rinmaydi", "ishonmaydi"] },
      { text: "Canva shablonini ishlatadi \u2014 minglab boshqa sotuvchida ham bor, farqlanmaydi.", dangerWords: ["minglab boshqa sotuvchida", "farqlanmaydi"] },
      { text: "Ba'zi kunlari post qilmaydi \u2014 sahifa o'lik ko'rinadi, sotuvlar tushadi.", dangerWords: ["o'lik ko'rinadi", "sotuvlar tushadi"] },
    ],
  },
  solution: {
    headline: "SAFA \u2014 suniy intellekt dastur",
    steps: "Telegramga mahsulot rasmini tashlang \u2014 2 daqiqada professional rasm tayyor. Oq fon, infografika, to'g'ri o'lcham \u2014 hammasi avtomatik. Instagram, Telegram, marketplace \u2014 barcha platformalar uchun ishlaydi.",
    boldWords: ["Telegramga", "2 daqiqada", "professional", "tayyor"],
    benefitLines: [
      "Oddiy telefondan ishlaydi.",
      "Ingliz tili kerak emas.",
      "Hech qanday texnik bilim shart emas.",
    ],
  },
  comparisonTable: {
    columns: ["Fotograf", "Dizayner", "SMM chi", "Canva", "SAFA"],
    rows: [
      {
        label: "Narx",
        cells: [
          { value: "50\u2013300k so'm", sentiment: "negative" },
          { value: "50\u2013300k so'm", sentiment: "negative" },
          { value: "1\u20132 mln/oy", sentiment: "negative" },
          { value: "Bepul (vaqt)", sentiment: "neutral" },
          { value: "99,000 so'm \u2014 bir marta", isHighlighted: true, sentiment: "positive" },
        ],
      },
      {
        label: "Vaqt",
        cells: [
          { value: "1 kun", sentiment: "negative" },
          { value: "1\u20132 kun", sentiment: "negative" },
          { value: "Kutish", sentiment: "negative" },
          { value: "30\u201360 daqiqa", sentiment: "neutral" },
          { value: "2 daqiqa", isHighlighted: true, sentiment: "positive" },
        ],
      },
      {
        label: "1 ta rasm narxi",
        cells: [
          { value: "50,000+", sentiment: "negative" },
          { value: "50,000+", sentiment: "negative" },
          { value: "\u2014", sentiment: "negative" },
          { value: "Bepul", sentiment: "neutral" },
          { value: "3,000 so'm", isHighlighted: true, sentiment: "positive" },
        ],
      },
      {
        label: "Sahifa izchilligi",
        cells: [
          { value: "Yo'q", sentiment: "negative" },
          { value: "Yo'q", sentiment: "negative" },
          { value: "Har xil", sentiment: "negative" },
          { value: "Shablon", sentiment: "neutral" },
          { value: "Doim bir xil", isHighlighted: true, sentiment: "positive" },
        ],
      },
      {
        label: "Oylik xarajat",
        cells: [
          { value: "Har safar yangi", sentiment: "negative" },
          { value: "Har safar yangi", sentiment: "negative" },
          { value: "1\u20132 mln/oy", sentiment: "negative" },
          { value: "25\u201350 soat", sentiment: "negative" },
          { value: "0 qo'shimcha", isHighlighted: true, sentiment: "positive" },
        ],
      },
    ],
  },
  curriculum: {
    headline: "Kursda nima o'rganasiz",
    items: [
      "Professional mahsulot rasmi \u2014 har qanday tovar uchun",
      "Infografika \u2014 o'lchamlar, xususiyatlar, brend rangi",
      "Instagram va Telegram uchun kontent tayyorlash",
      "Marketplace standarti \u2014 Uzum, Yandex, Wildberries",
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
      "Professional rasm moduli \u2014 har qanday tovar uchun",
      "Infografika moduli \u2014 o'lchamlar, xususiyatlar, brend rangi",
      "Instagram va Telegram kontent moduli",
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
      { question: "Har qanday tovar uchun ishlaydimi?", answer: "Ha. Aksesuar, elektronika, kosmetika, kiyim, oziq-ovqat \u2014 hammasi uchun." },
    ],
  },
};
