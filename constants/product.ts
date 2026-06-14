import { ProductItem } from "@/types";

export const products: ProductItem[] = [
  {
    id: 1,
    title: "SEM-PLS",
    description:
      "Panduan lengkap metode Partial Least Squares Structural Equation Modeling (PLS-SEM) untuk menganalisis hubungan antar variabel yang kompleks. Cocok untuk riset di bidang manajemen, ilmu sosial, dan bisnis — disusun agar mudah dipahami bahkan bagi pemula.",
    features: [
      "Rangkuman materi ringkas dan to the point",
      "Video tutorial simulasi penerapan metode",
      "Free contoh data untuk latihan langsung",
    ],
    coverImage: "/images/pages/product/books/sem-pls.png",
    learnMoreUrl: "https://clicky.id/clusterunair",
  },
  {
    id: 2,
    title: "Uji Asumsi Klasik",
    description:
      "Paket belajar uji asumsi klasik yang mencakup uji normalitas, homogenitas, multikolinearitas, autokorelasi, dan heteroskedastisitas. Dilengkapi e-book ringkas, video penjelasan, serta file data latihan agar kamu bisa langsung praktik.",
    features: [
      "E-book lengkap dan ringkas",
      "Video penjelasan yang mudah dipahami",
      "File data latihan siap pakai",
    ],
    coverImage: "/images/pages/product/books/uji-asumsi-klasik.png",
    learnMoreUrl: "https://clicky.id/clusterunair",
  },
  {
    id: 3,
    title: "Uji ANOVA",
    description:
      "Paket belajar ANOVA mulai dari uji satu arah, dua arah, hingga post-hoc test. Dilengkapi e-book, video tutorial, dan file data latihan beserta pembahasannya — biar kamu makin siap hadapi tugas, skripsi, atau riset.",
    features: [
      "E-book lengkap dan ringkas",
      "Video penjelasan yang mudah dipahami",
      "File data latihan + pembahasan",
    ],
    coverImage: "/images/pages/product/books/uji-anova.png",
    learnMoreUrl: "https://clicky.id/clusterunair",
  },
];
