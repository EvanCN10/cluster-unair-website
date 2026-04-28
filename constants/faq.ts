import type { FAQItem } from "@/types";

// Untuk menambah FAQ baru, tambahkan objek baru di array ini.
// id: nomor urut unik
// question: pertanyaan
// answer: jawaban
export const faqs: FAQItem[] = [
  {
    id: 1,
    question: "Jika saya masih belum tahu metode apa yang harus saya gunakan untuk data saya, bisakah saya konsultasikan terlebih dahulu sebelum memilih layanan?",
    answer: "Bisa banget dong, langsung aja hubungi kami di nomer yang tertera di bio kami yaa, nanti akan dibantu terkait metode apa yang bisa dipakai dalam data kakak 🥰",
  },
  {
    id: 2,
    question: "Apakah ada ketentuan maksimal waktu pemesanan jasa dengan tenggat waktu yang dibutuhkan?",
    answer: "Untuk pemesanan jasa, kami menyarankan minimal H-3 dari tenggat waktu yang dibutuhkan agar hasil dapat dikerjakan secara optimal. Namun kami akan berusaha semaksimal mungkin menyesuaikan kebutuhan kakak.",
  },
  {
    id: 3,
    question: "Bagaimana bila hasil yang diberikan pihak Cluster kurang sesuai dengan apa yang diinginkan?",
    answer: "Kami menyediakan sesi revisi untuk memastikan hasil yang diberikan sesuai harapan kakak. Silakan sampaikan feedback langsung ke tim kami dan kami akan segera menindaklanjuti.",
  },
  {
    id: 4,
    question: "Apakah Cluster bisa menyediakan jasa survey offline?",
    answer: "Tentu bisa! Kami melayani survei baik secara online maupun offline. Untuk survei offline, koordinasi lebih lanjut dapat dilakukan langsung dengan tim kami.",
  },
];
