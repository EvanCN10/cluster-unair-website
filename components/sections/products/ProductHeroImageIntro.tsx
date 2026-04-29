"use client";

import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";

type ProductHeroImageIntroProps = {
  src: string;
  alt: string;
};

// Match HeroFloatingDecorations intro style (no floating, only enter animation)
const INTRO_SCALE_FROM = 0.42;
const INTRO_DURATION = 1.4;
const INTRO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ProductHeroImageIntro = ({ src, alt }: ProductHeroImageIntroProps) => {
  return (
    <MotionConfig reducedMotion="never">
      <motion.div
        className="w-full max-w-[680px]"
        initial={{ scale: INTRO_SCALE_FROM, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: INTRO_DURATION, ease: INTRO_EASE }}
      >
        <Image
          src={src}
          alt={alt}
          width={680}
          height={600}
          sizes="(max-width: 1023px) 100vw, 680px"
          className="w-full h-auto object-cover rounded-photo"
          priority
        />
      </motion.div>
    </MotionConfig>
  );
};

export default ProductHeroImageIntro;
