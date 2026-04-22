import type { EventActivity } from "@/types";

export const EVENT_ACTIVITIES: EventActivity[] = [
  {
    id: 1,
    title: "Workshop\nOLAH Data (WOD)",
    description:
      "Pelatihan mengenai pengolahan data yang diberikan kepada mahasiswa statistika maupun non-statistika.\nPelatihan ini memberikan kesempatan kepada khalayak umum untuk mengenal lebih dalam statistika",
    location: "Aula Besar Kampus C, Unair",
    images: ["/images/pages/event/wod-photo.png"],
    imagePosition: "right",
  },
  {
    id: 2,
    title: "Visit\nCompany",
    description:
      "Kegiatan ini memberikan kesempatan kepada para pengurus Cluster untuk mengenal bagaimana para lulusan Statistika bekerja.\nHal ini dilakukan agar pengurus Cluster lebih siap untuk menghadapi dunia kerja nantinya.",
    location: "Aula Besar Kampus C, Unair",
    images: ["/images/pages/event/visit-company-photo.png"],
    imagePosition: "left",
  },
  {
    id: 3,
    title: "STUDI BANDING",
    description:
      "Studi banding dilakukan untuk meningkatkan kualitas serta inovasi dari Cluster dengan cara berbagi ilmu dengan organisasi yang bekerja di bidang yang sama.",
    location: "Aula Besar Kampus C, Unair",
    images: ["/images/pages/event/studi-banding-photo.png"],
    imagePosition: "right",
  },
];
