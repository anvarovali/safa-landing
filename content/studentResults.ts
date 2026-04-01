import type { StudentResultsContent } from "./types";

/** Shared gallery — same assets on all niche routes unless overridden */
export const defaultStudentResults: StudentResultsContent = {
  headline: "Kursni bitirib, siz ham qila olasiz😉",
  caption: "O'quvchimiz natijasi",
  items: [
    { src: "/student-results/r13.png", alt: "O'quvchi ishi — krossovka infografikasi" },
    { src: "/student-results/r14.png", alt: "O'quvchi ishi — tibbiy kiyim infografikasi" },
    { src: "/student-results/r11.png", alt: "O'quvchi ishi — forma infografikasi" },
    { src: "/student-results/r10.png", alt: "O'quvchi ishi — oshpaz kurtikasi infografikasi" },
    { src: "/student-results/r9.png", alt: "O'quvchi ishi — mahsulot kartochkasi" },
    { src: "/student-results/r6.png", alt: "O'quvchi ishi — namuna 6" },
    { src: "/student-results/r7.png", alt: "O'quvchi ishi — namuna 7" },
    { src: "/student-results/r8.png", alt: "O'quvchi ishi — namuna 8" },
  ],
};
