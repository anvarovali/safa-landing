import { NicheContent } from "./types";

export const kiyimContent: NicheContent = {
  niche: "kiyim",
  slug: "kiyim",
  metaTitle: "SAFA — Kiyim-kechak sotuvchilar uchun AI rasm tayyorlash kursi",
  metaDescription: "Instagram va Telegram uchun professional kiyim rasmlari — AI model, katalog, infografika. 99,000 so'mga.",
  hero: {
    preHeadline: "Kiyim-kechak sotuvchilar uchun",
    headline: "QANDAY QILIB ATIGI 2 DAQIQADA MODELGA, FOTOGRAFGA PUL SARFLAMASDAN PROFESSIONAL KATALOG TAYYORLASh MUMKIN?",
    headlinePart1: "QANDAY QILIB ATIGI 2 DAQIQADA MODELGA, FOTOGRAFGA PUL SARFLAMASDAN PROFESSIONAL KATALOG TAYYORLASh MUMKIN?",
    headlineHighlights: ["2 daqiqada", "PROFESSIONAL KATALOG"],
    headlinePart2: "99,000 so'mga hammasini o'zingiz 5 daqiqada qila olasiz",
    headlinePart2Highlights: ["99,000 so'mga", "5 daqiqada"],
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
    headline: "Har bir kiyim uchun professional rasm tayyorlash qanchaga tushadi?",
    points: [
      { label: "Model yollasangiz", detail: "100,000 dan 500,000 so'mgacha, har bir sessiada." },
      { label: "Fotograf yollasangiz", detail: "alohida pul, alohida vaqt, natija kafolatlanmaydi." },
      { label: "SMM chi yollasangiz", detail: "oyiga 3,000,000 so'm, natija noaniq." },
      { label: "Canvada o'zingiz qilsangiz", detail: "yarim soat har bir rasm, sahifa izchil ko'rinmaydi." },
    ],
    closingLine: "10 ta yangi kiyim keldi \u2014 hisoblab ko'ring. Bu pul har hafta ketadi.",
  },
  problem: {
    headline: "Shu xarajatlarni ko'rib ko'pchilik nima qiladi?",
    points: [
      { text: "Oddiy sotuvchini model qiladi \u2014 professional ko'rinmaydi, xaridorni jalb qilmaydi.", dangerWords: ["professional ko'rinmaydi", "jalb qilmaydi"] },
      { text: "Ilgichga osib rasm oladi \u2014 kiyim qanday turishi ko'rinmaydi.", dangerWords: ["ko'rinmaydi"] },
      { text: "Yuzini yashirib selfie oladi \u2014 sahifa ishonchsiz ko'rinadi.", dangerWords: ["ishonchsiz ko'rinadi"] },
      { text: "Sahifa tartibsiz \u2014 har xil fon, har xil uslub, brend yo'q.", dangerWords: ["tartibsiz", "brend yo'q"] },
    ],
  },
  solution: {
    headline: "SAFA suniy intellekt dasturi",
    steps: "Kiyim rasmini telegramga tashlang. 5 daqiqada AI model kiyimni kiyib oladi, professional fon qo'yiladi, Instagram o'lchamida tayyor chiqadi. Model yollamaysiz. Fotograf kerak emas. Har safar bir xil model \u2014 sahifangiz premium ko'rinadi.",
    boldWords: ["telegramga", "5 daqiqada", "professional", "tayyor"],
    benefitLines: [
      "Oddiy telefondan ishlaydi.",
      "Ingliz tili kerak emas.",
      "Hech qanday texnik bilim shart emas.",
    ],
  },
  comparisonTable: {
    columns: ["Model", "Fotograf", "SMM chi", "Canva", "SAFA"],
    rows: [
      {
        label: "Narx",
        cells: [
          { value: "100\u2013500k so'm/soat", sentiment: "negative" },
          { value: "200\u2013500k so'm", sentiment: "negative" },
          { value: "1\u20132 mln so'm/oy", sentiment: "negative" },
          { value: "Bepul (vaqt)", sentiment: "neutral" },
          { value: "99,000 so'm \u2014 bir marta", isHighlighted: true, sentiment: "positive" },
        ],
      },
      {
        label: "Vaqt",
        cells: [
          { value: "Qidirish + kutish", sentiment: "negative" },
          { value: "1 kun", sentiment: "negative" },
          { value: "Kutish", sentiment: "negative" },
          { value: "30\u201360 daqiqa", sentiment: "neutral" },
          { value: "5 daqiqa", isHighlighted: true, sentiment: "positive" },
        ],
      },
      {
        label: "1 soatda",
        cells: [
          { value: "5\u20136 ta kiyim", sentiment: "negative" },
          { value: "\u2014", sentiment: "negative" },
          { value: "\u2014", sentiment: "negative" },
          { value: "1\u20132 ta rasm", sentiment: "neutral" },
          { value: "70+ ta rasm", isHighlighted: true, sentiment: "positive" },
        ],
      },
      {
        label: "Izchillik",
        cells: [
          { value: "Har safar boshqa", sentiment: "negative" },
          { value: "Har xil", sentiment: "negative" },
          { value: "Kafolatlanmagan", sentiment: "negative" },
          { value: "Shablon", sentiment: "neutral" },
          { value: "Doim bir xil model", isHighlighted: true, sentiment: "positive" },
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
      "AI model \u2014 kiyimni virtual model kiyib ko'rsatadi",
      "Instagram katalog \u2014 professional sahifa yaratish",
      "Sahifa izchilligi \u2014 bir xil fon, uslub, brend",
      "Reels va Stories uchun vizual kontent",
      "1 soatda butun kolleksiyani tayyorlash",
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
      "AI model moduli \u2014 kiyimni virtual model kiyib ko'rsatadi",
      "Instagram katalog moduli \u2014 professional sahifa",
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
      { question: "Model haqiqiymi?", answer: "AI model \u2014 haqiqiy modelga o'xshash, lekin virtual. Har safar bir xil model ishlatiladi." },
      { question: "Platformalar pullikmi?", answer: "Ha, ba'zilari. Lekin 1 ta rasm atigi 3,000 so'mga chiqadi. Bepul usullar ham o'rgatiladi." },
      { question: "Natija qachon ko'rinadi?", answer: "2\u20133 ta dars ko'rib, o'sha kunni o'zida ishlay boshlaysiz." },
      { question: "Faqat kiyim uchunmi?", answer: "Asosan kiyim-kechak uchun optimallashtirilgan. Boshqa tovarlar uchun umumiy kurs bor." },
    ],
  },
};
