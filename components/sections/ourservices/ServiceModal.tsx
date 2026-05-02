"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

// ── Types ─────────────────────────────────────────────────────────────────────
export type ServiceType = "analisis" | "konsultasi" | "survei";

interface ServiceModalProps {
  open: boolean;
  service: ServiceType | null;
  onClose: () => void;
}

// ── Shared helpers ────────────────────────────────────────────────────────────
const WA_LINK =
  "https://api.whatsapp.com/message/JETFKOMUOV7ON1?autoload=1&app_absent=0";

const StepNumber = ({ n }: { n: number }) => (
  <div
    className="shrink-0 w-9 h-9 rounded-[18px] flex items-center justify-center drop-shadow-[0px_4px_6px_rgba(226,179,91,0.3)]"
    style={{
      background: "linear-gradient(135deg, #e2b35b 0%, #b4852b 100%)",
    }}
  >
    <span className="text-[#110206] text-[15px] font-bold leading-none">
      {n}
    </span>
  </div>
);

const Divider = () => (
  <div className="absolute left-4.25 top-10 -bottom-5 w-0.5 bg-white/8" />
);

const BulletItem = ({
  label,
  sub,
}: {
  label: string;
  sub?: string;
}) => (
  <div className="flex gap-3 items-start">
    <div className="mt-2 shrink-0 w-1 h-1 rounded-sm bg-gold" />
    <span className="text-[14px] font-semibold text-white/90 leading-5.25">
      {label}
      {sub && (
        <span className="font-normal text-white/70 ml-1">{sub}</span>
      )}
    </span>
  </div>
);

const PhoneButton = () => (
  <a
    href={WA_LINK}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2.5 px-5.25 py-3.25 rounded-full bg-[rgba(226,179,91,0.1)] border border-[rgba(226,179,91,0.2)] hover:bg-[rgba(226,179,91,0.18)] transition-colors"
  >
    <div className="relative w-4.5 h-4.5 shrink-0">
      <Image src="/icons/Logo_telepon.svg" alt="" fill className="object-contain" />
    </div>
    <span className="text-white text-[14px] font-semibold leading-none">
      085117149070 (Admin)
    </span>
  </a>
);

const ModalShell = ({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle: string;
  onClose: () => void;
  children: React.ReactNode;
}) => (
  <div
    className="relative flex flex-col w-full rounded-3xl overflow-hidden border border-[rgba(83,4,4,0.4)]"
    style={{
      background:
        "linear-gradient(146deg, rgba(255,255,255,0.008) 0%, rgba(255,255,255,0.004) 100%), linear-gradient(90deg, rgba(49,4,25,0.95) 0%, rgba(49,4,25,0.95) 100%)",
    }}
  >
    {/* Close button */}
    <button
      onClick={onClose}
      aria-label="Tutup modal"
      className="absolute top-5 right-5 z-20 w-10 h-10 flex items-center justify-center rounded-photo bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
    >
      <Image src="/icons/exit.svg" alt="close" width={16} height={16} className="opacity-70" />
    </button>

    {/* Header */}
    <div
      className="flex flex-col items-center gap-3 px-10 pt-12 pb-8"
      style={{
        background:
          "linear-gradient(180deg, rgba(183,31,59,0.15) 0%, rgba(183,31,59,0) 100%)",
      }}
    >
      {/* Badge */}
      <div
        className="px-4.25 py-1.75 rounded-full border border-[rgba(226,179,91,0.3)] flex items-center"
        style={{
          background:
            "linear-gradient(133deg, rgba(226,179,91,0.2) 0%, rgba(226,179,91,0.05) 100%)",
        }}
      >
        <span className="text-gold text-[13px] font-bold tracking-[1px]">
          SOP LAYANAN
        </span>
      </div>

      {/* Title */}
      <h2 className="text-white text-body font-bold tracking-[-0.5px] text-center leading-tight">
        {title}
      </h2>

      {/* Subtitle */}
      <p className="text-white/70 text-[15px] text-center leading-6 max-w-110">
        {subtitle}
      </p>
    </div>

    {/* Scrollable body */}
    <div className="overflow-y-auto max-h-[60vh] px-10 pb-8 sm:px-12">
      {children}
    </div>

    {/* Footer */}
    <div className="border-t border-white/5 bg-black/40 flex items-center justify-center py-6 px-12">
      <PhoneButton />
    </div>
  </div>
);

// ── ANALISIS DATA (2 pages) ───────────────────────────────────────────────────
const AnalisisDataPage1 = () => (
  <div className="flex flex-col gap-6">
    {/* Step 1 */}
    <div className="relative flex gap-5 items-start">
      <StepNumber n={1} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          Klien menghubungi CP yang tertera di poster jasa analisis, konsultasi,
          dan survei.
        </p>
      </div>
    </div>

    {/* Step 2 */}
    <div className="relative flex gap-5 items-start">
      <StepNumber n={2} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1 flex flex-col gap-3">
        <p className="text-white text-[15px] font-medium leading-6">
          Klien dimohon untuk mengisi formulir identitas dan keperluan analisis
          yang berupa:
        </p>
        <div className="flex flex-col gap-2">
          <BulletItem label="Nama Lengkap:" />
          <BulletItem label="Asal Institusi:" />
          <BulletItem label="Tujuan Analisis:" sub="(skripsi, tugas, dll)" />
          <BulletItem label="Metode:" />
          <BulletItem label="Keperluan:" />
          <BulletItem label="Deadline:" />
          <BulletItem label="No. WhatsApp:" />
        </div>
      </div>
    </div>

    {/* Step 3 */}
    <div className="relative flex gap-5 items-start">
      <StepNumber n={3} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1 flex flex-col gap-3">
        <p className="text-white text-[15px] font-medium leading-6">
          CP akan memastikan:
        </p>
        <div className="flex flex-col gap-2">
          <BulletItem label="Metode analisis yang sesuai dengan data dan rumusan masalah." />
          <BulletItem label="Tujuan penelitian dan rumusan masalah yang akan dibahas." />
          <BulletItem label="Output yang diharapkan oleh klien." />
        </div>
      </div>
    </div>

    {/* Step 4 */}
    <div className="relative flex gap-5 items-start">
      <StepNumber n={4} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          CP menentukan harga dan klien dimohon membayar DP sebesar 50%
          terlebih dahulu.
        </p>
      </div>
    </div>

    {/* Step 5 */}
    <div className="relative flex gap-5 items-start">
      <StepNumber n={5} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          Tim penganalisis akan menghubungi klien untuk penjelasan lebih lanjut.
        </p>
      </div>
    </div>

    {/* Step 6 (last on page 1, no divider) */}
    <div className="flex gap-5 items-start">
      <StepNumber n={6} />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          Proses pengerjaan analisis sesuai dengan kesepakatan waktu.
        </p>
      </div>
    </div>
  </div>
);

const AnalisisDataPage2 = () => (
  <div className="flex flex-col gap-7">
    {/* Step 6 */}
    <div className="relative flex gap-5 items-start">
      <StepNumber n={6} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          Proses pengerjaan analisis sesuai dengan kesepakatan waktu.
        </p>
      </div>
    </div>

    {/* Step 7 */}
    <div className="relative flex gap-5 items-start">
      <StepNumber n={7} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          Tim humas akan mengirimkan hasil analisis jika klien telah melakukan
          pelunasan.
        </p>
      </div>
    </div>

    {/* Step 8 */}
    <div className="relative flex gap-5 items-start">
      <StepNumber n={8} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1 flex flex-col gap-3">
        <p className="text-white text-[15px] font-medium leading-6">
          Klien diberikan revisi secara gratis jika kesalahan murni berasal dari
          tim analisis.
        </p>
        <div className="inline-flex items-center gap-1.5 px-3.25 py-1.75 rounded-sm-button bg-[rgba(46,160,67,0.15)] border border-[rgba(46,160,67,0.3)] self-start">
          <div className="relative w-3.25 h-3.25 shrink-0">
            <Image src="/icons/Group_Centang.svg" alt="" fill className="object-contain" />
          </div>
          <span className="text-[#56d364] text-[13px] font-semibold">
            Revisi Gratis Tersedia
          </span>
        </div>
      </div>
    </div>

    {/* Step 9 */}
    <div className="relative flex gap-5 items-start">
      <StepNumber n={9} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1 flex flex-col gap-3">
        <p className="text-white text-[15px] font-medium leading-6">
          Dana yang telah dibayarkan tidak dapat dikembalikan.
        </p>
        <div className="inline-flex items-center gap-1.5 px-3.25 py-1.75 rounded-sm-button bg-[rgba(210,153,34,0.15)] border border-[rgba(210,153,34,0.3)] self-start">
          <div className="relative w-3.25 h-3.25 shrink-0">
            <Image src="/icons/Warning.svg" alt="" fill className="object-contain" />
          </div>
          <span className="text-[#e3b341] text-[13px] font-semibold">
            Non-refundable
          </span>
        </div>
      </div>
    </div>

    {/* Step 10 */}
    <div className="flex gap-5 items-start">
      <StepNumber n={10} />
      <div className="pb-2 pt-1.5 flex-1 flex flex-col gap-4">
        <p className="text-white text-[15px] font-medium leading-6">
          Apabila membutuhkan konsultasi via tatap muka secara daring selama
          pengerjaan analisis, klien dapat menambah biaya tambahan.
        </p>
        {/* Extra card */}
        <div
          className="flex gap-4 items-start p-4.25 rounded-[12px] border border-[rgba(226,179,91,0.2)]"
          style={{
            background:
              "linear-gradient(131deg, rgba(226,179,91,0.1) 0%, rgba(226,179,91,0.02) 100%)",
          }}
        >
          <div className="w-9 h-9 shrink-0 rounded-[10px] bg-[rgba(226,179,91,0.2)] flex items-center justify-center">
            <div className="relative w-5 h-5">
              <Image src="/icons/Logo_Kamera.svg" alt="" fill className="object-contain" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="text-white text-[15px] font-bold leading-5.5">
              Konsultasi Daring Ekstra
            </p>
            <p className="text-white/85 text-[14px] leading-5.25">
              Maksimal 1 jam per sesi tatap muka daring dengan tim analis.
            </p>
            <div className="inline-flex items-center px-2.75 py-1.25 rounded-md bg-[rgba(226,179,91,0.15)] border border-[rgba(226,179,91,0.2)] self-start">
              <span className="text-gold text-[13px] font-bold">
                Rp 25.000 / tatap muka
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ── KONSULTASI ────────────────────────────────────────────────────────────────
const KonsultasiContent = () => (
  <div className="flex flex-col gap-6">
    <div className="relative flex gap-5 items-start">
      <StepNumber n={1} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          Klien menghubungi CP yang tertera di poster jasa analisis, konsultasi,
          dan survei.
        </p>
      </div>
    </div>

    <div className="relative flex gap-5 items-start">
      <StepNumber n={2} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1 flex flex-col gap-3">
        <p className="text-white text-[15px] font-medium leading-6">
          Klien dimohon untuk mengisi formulir identitas dan keperluan analisis
          yang berupa:
        </p>
        <div className="flex flex-col gap-2">
          <BulletItem label="Nama Lengkap:" />
          <BulletItem label="Asal Institusi:" />
          <BulletItem label="Tujuan Analisis:" sub="(skripsi, tugas, dll)" />
          <BulletItem label="Metode:" />
          <BulletItem label="Keperluan:" />
          <BulletItem label="Deadline:" />
          <BulletItem label="No. WhatsApp:" />
        </div>
      </div>
    </div>

    <div className="relative flex gap-5 items-start">
      <StepNumber n={3} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1 flex flex-col gap-3">
        <p className="text-white text-[15px] font-medium leading-6">
          CP akan memastikan:
        </p>
        <div className="flex flex-col gap-2">
          <BulletItem label="Tujuan penelitian dan rumusan masalah yang akan dibahas." />
          <BulletItem label="Output yang diharapkan oleh klien." />
        </div>
      </div>
    </div>

    <div className="relative flex gap-5 items-start">
      <StepNumber n={4} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          CP menentukan harga dan klien dimohon membayar DP sebesar 50%
          terlebih dahulu.
        </p>
      </div>
    </div>

    <div className="relative flex gap-5 items-start">
      <StepNumber n={5} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          Tim penganalisis akan menghubungi klien untuk menyepakati jadwal
          konsultasi.
        </p>
      </div>
    </div>

    <div className="flex gap-5 items-start">
      <StepNumber n={6} />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          Klien melakukan pelunasan pembayaran saat konsultasi telah selesai.
        </p>
      </div>
    </div>
  </div>
);

// ── SURVEI ────────────────────────────────────────────────────────────────────
const SurveiContent = () => (
  <div className="flex flex-col gap-6">
    <div className="relative flex gap-5 items-start">
      <StepNumber n={1} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          Klien menghubungi CP yang tertera di poster jasa analisis, konsultasi,
          dan survei.
        </p>
      </div>
    </div>

    <div className="relative flex gap-5 items-start">
      <StepNumber n={2} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1 flex flex-col gap-3">
        <p className="text-white text-[15px] font-medium leading-6">
          Klien dimohon untuk mengisi formulir identitas dan keperluan analisis
          yang berupa:
        </p>
        <div className="flex flex-col gap-2">
          <BulletItem label="Nama Lengkap:" />
          <BulletItem label="Asal Institusi:" />
          <BulletItem label="Tujuan Analisis:" sub="(skripsi, tugas, dll)" />
          <BulletItem label="Target Responden:" />
          <BulletItem label="Kriteria Responden:" />
          <BulletItem label="Link Form:" />
          <BulletItem label="Deadline:" />
          <BulletItem label="No. WhatsApp:" />
        </div>
      </div>
    </div>

    <div className="relative flex gap-5 items-start">
      <StepNumber n={3} />
      <Divider />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          CP menentukan harga dan klien dimohon membayar DP sebesar 50%
          terlebih dahulu.
        </p>
      </div>
    </div>

    <div className="flex gap-5 items-start">
      <StepNumber n={4} />
      <div className="pb-2 pt-1.5 flex-1">
        <p className="text-white text-[15px] font-medium leading-6">
          Klien melakukan pelunasan pembayaran saat jasa survei telah selesai.
        </p>
      </div>
    </div>
  </div>
);

// ── Main Modal Component ──────────────────────────────────────────────────────
const ServiceModalContent = ({
  service,
  onClose,
}: {
  service: ServiceType;
  onClose: () => void;
}) => {
  const [page, setPage] = useState(0);

  const isAnalisis = service === "analisis";
  const totalPages = isAnalisis ? 2 : 1;

  const titles: Record<ServiceType, string> = {
    analisis: "Analisis Data",
    konsultasi: "Konsultasi Data",
    survei: "Survei",
  };

  const subtitle =
    "Panduan alur komunikasi dan pengerjaan untuk memastikan hasil yang terarah dan sesuai kebutuhan.";

  return (
    <>
      {/* Modal panel */}
      <motion.div
        key="panel"
        initial={{ opacity: 0, scale: 0.93, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 24 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="relative w-full max-w-180"
        onClick={(e) => e.stopPropagation()}
      >
        <ModalShell title={titles[service]} subtitle={subtitle} onClose={onClose}>
          {/* Animated page content */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${service}-${page}`}
              initial={{ opacity: 0, x: page === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: page === 0 ? 20 : -20 }}
              transition={{ duration: 0.22 }}
            >
              {service === "analisis" && page === 0 && <AnalisisDataPage1 />}
              {service === "analisis" && page === 1 && <AnalisisDataPage2 />}
              {service === "konsultasi" && <KonsultasiContent />}
              {service === "survei" && <SurveiContent />}
            </motion.div>
          </AnimatePresence>

          {/* Pagination (only for Analisis Data) */}
          {isAnalisis && (
            <div className="flex items-center justify-between mt-8">
              {/* Prev */}
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                aria-label="Halaman sebelumnya"
              >
                <Image
                  src="/icons/panah_before.svg"
                  alt="prev"
                  width={16}
                  height={16}
                />
              </button>

              {/* Dots */}
              <div className="flex gap-2 items-center">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      i === page ? "w-6 bg-gold" : "w-2 bg-white/20"
                    }`}
                    aria-label={`Halaman ${i + 1}`}
                  />
                ))}
              </div>

              {/* Next */}
              <button
                onClick={() =>
                  setPage((p) => Math.min(totalPages - 1, p + 1))
                }
                disabled={page === totalPages - 1}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                aria-label="Halaman berikutnya"
              >
                <Image
                  src="/icons/panah_after.svg"
                  alt="next"
                  width={16}
                  height={16}
                />
              </button>
            </div>
          )}
        </ModalShell>
      </motion.div>
    </>
  );
};

const ServiceModal = ({ open, service, onClose }: ServiceModalProps) => {
  // Lock body scroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && service && (
        // Backdrop
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(6px)" }}
          onClick={onClose}
        >
          <ServiceModalContent service={service} onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ServiceModal;
